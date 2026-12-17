import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = path.resolve("photos-source");
const destination = path.resolve("public/assets");
const originals = await fs.readdir(source).catch(error => {
  if (error.code === "ENOENT") return [];
  throw error;
});

for (const name of originals) {
  let pipeline = sharp(path.join(source, name)).rotate();
  let file;
  if (name === "cyber-hub-social.jpg" || /^cyber-hub-social\.(?:jpeg|png|webp|heic)$/i.test(name)) {
    file = path.join("photos", name.replace(/\.[^.]+$/, ".jpg").toLowerCase());
  } else if (name === "rom-com-still.jpg") {
    // Inspected 2048 × 1365 slide. Inset from all four edges of the exposure.
    pipeline = pipeline.extract({ left: 45, top: 32, width: 1956, height: 1304 });
    file = "stills/rom-com-still.jpg";
  } else if (/^rom-com-still-2\.(?:jpe?g|png|webp|heic)$/i.test(name)) {
    file = "stills/rom-com-still-2.jpg";
  } else continue;

  const output = path.join(destination, file);
  await fs.mkdir(path.dirname(output), { recursive: true });
  pipeline = pipeline.resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true });
  const bytes = await pipeline.jpeg({ quality: 86, progressive: true }).toBuffer();
  const meta = await sharp(bytes).metadata();
  if (meta.exif || meta.xmp || meta.iptc || meta.icc) throw new Error(`Metadata remains in ${file}`);
  await fs.writeFile(output, bytes);
  console.log(`Prepared ${file} (${meta.width} × ${meta.height})`);
}
