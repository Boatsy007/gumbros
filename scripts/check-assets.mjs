// Required image asset guard.
// - Vercel PRODUCTION builds: fail if any required asset is missing (no placeholders can ship).
// - Preview / local builds: warn only, so the design can be reviewed while photography is pending.
import { existsSync, readFileSync } from "node:fs";

const { assets } = JSON.parse(readFileSync(new URL("../assets.manifest.json", import.meta.url), "utf8"));
const missing = Object.values(assets).filter((a) => !existsSync(new URL(`../${a.path}`, import.meta.url)));
const isProduction = process.env.VERCEL_ENV === "production" || process.env.ENFORCE_ASSETS === "true";

if (!missing.length) {
  console.log(`✓ All ${Object.keys(assets).length} required image assets present.`);
  process.exit(0);
}

const list = missing.map((a) => `  • ${a.path}\n      ${a.describe}`).join("\n\n");
if (isProduction) {
  console.error(`\n✖ ${missing.length} required image asset(s) missing. Production will not build with placeholders.\n\n${list}\n`);
  process.exit(1);
}
console.warn(`\n⚠ ${missing.length} required image asset(s) missing — allowed for preview builds only.\n\n${list}\n`);
