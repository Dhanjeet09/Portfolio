// Rasterizes public/og.svg -> public/og.png (1200x630) with sharp.
// Social platforms (LinkedIn, X, Facebook, WhatsApp) do not render SVG
// as Open Graph images, so the build pre-generates a PNG.
// Dev-only build tooling: sharp ships with Next.js (image optimization),
// no extra runtime dependency.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public", "og.png");

const svg = readFileSync(path.join(root, "public", "og.svg"));
const png = await sharp(svg)
  .resize(1200, 630)
  .png()
  .toFile(out);

console.log(
  `og.png written: ${png.width}x${png.height}, ${(png.size / 1024).toFixed(1)} KB -> ${out}`,
);
