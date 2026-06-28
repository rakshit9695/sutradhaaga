// One-off image conditioning for the curated (amateur) source photos.
// Cannot add resolution, but normalises exposure, deepens colour, sharpens the
// weave, and standardises size/quality so the set reads as art-directed.
//
//   node scripts/process-images.mjs
//
import sharp from "sharp";
import { readdir, rename, stat } from "node:fs/promises";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(jpe?g)$/i.test(entry.name)) out.push(p);
  }
  return out;
}

const files = await walk(root);
let done = 0;

for (const file of files) {
  const tmp = file + ".tmp" + extname(file);
  const before = (await stat(file)).size;

  await sharp(file)
    .rotate() // honour EXIF orientation
    .resize({ width: 1600, withoutEnlargement: true })
    .modulate({ saturation: 1.06, brightness: 1.01 })
    .linear(1.05, -4) // gentle contrast
    .sharpen({ sigma: 1.0, m1: 0.6, m2: 0.4 })
    .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(tmp);

  await rename(tmp, file);
  const after = (await stat(file)).size;
  done++;
  console.log(
    `✓ ${file.replace(root, "").replace(/\\/g, "/")}  ${(before / 1024) | 0}KB → ${(after / 1024) | 0}KB`
  );
}

console.log(`\nConditioned ${done} images.`);
