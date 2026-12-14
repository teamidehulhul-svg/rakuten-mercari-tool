# 2026-12-14 セキュリティ更新（継続中）

前回の専用ブランチを引き継ぎ、重複PRは作成していない。最新mainと本番deploymentはbaseline.jsonに保存。

- Node.js公式の公開済み24.24.0をSHA256照合して使用。.nvmrc/CIを固定。enginesはVercel対応の24.xを維持。
- prebuildで実Nodeバージョンを表示し24.24.0未満の24系でビルドを拒否。instrumentationはNode起動時にprocess.versionだけを記録し、環境変数や認証情報は出力しない。
- Vercelのビルド版・実行版はログで別々に確認する。設定24.xだけで安全なパッチ稼働済みとは扱わない。パッチの直接指定は行っていない。
- 前回のNext.js/間接依存修正を維持し、新しい監査を実施。メジャー移行は別PR。
- Dependabot設定、週次/PR依存監査を追加。既存ビルド・テストCIは再利用し、自動マージ・自動本番反映設定は追加しない。
- GitHub Actionsの公式v7リリースをコミットSHAに固定（Node24 runtime）。既存workerのPythonは公式3.11.18へ同系列更新。
- Dependabot警告はAPIが無効と応答。有効化はintegration権限不足403で不可。所有者によるSettings → Code securityでDependabot alerts有効化が必要。設定追加と実際の警告有効化を混同しない。
- NVD直接参照はHTTP403。Node公式告知・npm監査/GHSAを照合。指定4件はHigh、同じ公式リリースの他の修正も24.24.0に含む。
- Google Sheets連携とDrive保管室は別の未マージPRにあり、今回勝手にマージしない。現在mainの実装範囲で確認する。
- 本番データ、作品、Driveファイル、認証方式、DB構造、課金設定は変更しない。
- プレビューの一時共有は前回自動審査が明示承認不足を理由に拒否。今回も承認待ちで再作成していない。必要テスト未確認ならPR保留とする。

ロールバック: baseline.jsonに保存したdeployment.idへInstant Rollback。DB復元・初期化は不要。GitHubは変更のマージをrevertして再デプロイする。

公式情報:
- https://nodejs.org/en/blog/vulnerability/december-2026-security-releases
- https://nextjs.org/support-policy （15は2027-01-31終了）

詳細なテスト結果・実行バージョンは最終報告へ追記する。
