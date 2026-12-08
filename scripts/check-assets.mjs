// Image asset guard.
// - Vercel PRODUCTION builds fail if any asset marked `required` is missing.
// - Optional photos (firewood product shots) only warn; their sections render without an image until supplied.
// - Preview / local builds warn only.
import { existsSync, readFileSync } from "node:fs";

const { assets } = JSON.parse(readFileSync(new URL("../assets.manifest.json", import.meta.url), "utf8"));
const missing = Object.values(assets).filter((a) => !existsSync(new URL(`../${a.path}`, import.meta.url)));
const isProduction = process.env.VERCEL_ENV === "production" || process.env.ENFORCE_ASSETS === "true";
const fmt = (list) => list.map((a) => `  • ${a.path}\n      ${a.describe}`).join("\n\n");

const missingRequired = missing.filter((a) => a.required);
const missingOptional = missing.filter((a) => !a.required);

if (isProduction && missingRequired.length) {
  console.error(`\n✖ ${missingRequired.length} required image asset(s) missing. Production will not build.\n\n${fmt(missingRequired)}\n`);
  process.exit(1);
}
if (missing.length) {
  console.warn(`\n⚠ ${missing.length} image asset(s) not yet supplied (sections render without them):\n\n${fmt(isProduction ? missingOptional : missing)}\n`);
} else {
  console.log(`✓ All ${Object.keys(assets).length} image assets present.`);
}
