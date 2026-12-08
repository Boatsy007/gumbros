// Fails the build if any required photographic or brand asset is missing.
import { existsSync, readFileSync } from "node:fs";

const { assets } = JSON.parse(readFileSync(new URL("../assets.manifest.json", import.meta.url), "utf8"));
const missing = Object.values(assets).filter((a) => !existsSync(new URL(`../${a.path}`, import.meta.url)));

if (missing.length) {
  console.error(`\n✖ ${missing.length} required image asset(s) missing. The site will not build with placeholders.\n`);
  for (const a of missing) console.error(`  • ${a.path}\n      ${a.describe}\n`);
  process.exit(1);
}
console.log(`✓ All ${Object.keys(assets).length} required image assets present.`);
