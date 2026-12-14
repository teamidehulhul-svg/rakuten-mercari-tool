const [major, minor] = process.versions.node.split('.').map(Number);
console.info(`[security-runtime] build Node.js ${process.version}`);
if (major !== 24 || minor < 24) {
  throw new Error('Node.js 24.24.0 or a later patched 24.x release is required');
}
