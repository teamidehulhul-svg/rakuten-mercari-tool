export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    console.info(`[security-runtime] server Node.js ${process.version}`);
  }
}
