import { readFile, writeFile } from "node:fs/promises";
import { readPublicOrigin } from "../public-origin.mjs";

const origin = readPublicOrigin();
const host = new URL(origin).host;
for (const name of ["robots.txt", "sitemap.xml", "llms.txt", "manifest.webmanifest"]) {
  const asset = new URL("../out-build/" + name, import.meta.url);
  const content = await readFile(asset, "utf8");
  await writeFile(asset, content.replace(/https:\/\/chanshui\.dev|chanshui\.dev/g, (match) =>
    match.startsWith("https://") ? origin : host));
}
