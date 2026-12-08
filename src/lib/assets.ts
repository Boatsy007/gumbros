import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

/** True if a file under /public exists at build time. Used to show "photo pending" frames on previews. */
export function assetExists(src: string): boolean {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}
