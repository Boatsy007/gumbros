/** Asset paths (e.g. "/images/hero.jpg") present at build time — resolved in next.config.ts. */
const present: string[] = JSON.parse(process.env.GUMBROS_PRESENT_ASSETS ?? "[]");

export function assetExists(src: string): boolean {
  return present.includes(src);
}
