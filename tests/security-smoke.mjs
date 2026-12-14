// Disposable browser contexts only. No camera permission, external search or production writes.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
const base = process.env.APP_TEST_URL || 'http://127.0.0.1:3027';
(async () => {
  for (const [engine, type] of Object.entries({ chromium, webkit })) {
    const browser = await type.launch({ headless: true });
    try {
      for (const width of [390, 1280]) {
        const context = await browser.newContext({ viewport: { width, height: 900 } });
        try {
          const page = await context.newPage();
          const errors = [];
          page.on('pageerror', error => errors.push(error.message));
          for (const label of ['利益計算', '在庫管理', '収支表', '出品サポート', 'リサーチ']) {
            assert.equal((await page.goto(base, { waitUntil: 'networkidle' })).status(), 200);
            await page.getByRole('button').filter({ hasText: label }).first().click();
            await page.getByRole('heading', { name: new RegExp(label === 'リサーチ' ? '楽天で仕入れ候補検索' : label) }).first().waitFor();
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label);
          }
          await page.goto(base, { waitUntil: 'networkidle' });
          await page.getByRole('button').filter({ hasText: '利益計算' }).first().click();
          await page.getByLabel('仕入れ合計（円）', { exact: true }).fill('1000');
          await page.getByLabel('メルカリ・ラクマ販売予定価格', { exact: true }).fill('2000');
          await page.getByLabel('発送送料', { exact: true }).fill('300');
          await page.getByText('+¥500', { exact: true }).waitFor();
          assert.ok((await page.locator('body').innerText()).includes('25.0%'));
          await page.getByRole('button').filter({ hasText: 'Yahoo!フリマ' }).first().click();
          await page.getByText('+¥600', { exact: true }).waitFor();
          assert.equal((await context.request.get(base + '/manifest.webmanifest')).status(), 200);
          assert.deepEqual(errors, []);
          console.log(`PASS ${engine} ${width}px: navigation, Mercari/Yahoo fees and profits, responsive layout, PWA`);
        } finally { await context.close(); }
      }
    } finally { await browser.close(); }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
