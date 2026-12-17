// Builds content/image-meta.json: width, height and a tiny blur placeholder for every
// image in public/assets. Runs automatically before `dev` and `build`.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public");
const out = {};
function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(webp|png|jpe?g)$/i.test(f.name)) out["/" + path.relative(root, p).split(path.sep).join("/")] = p;
  }
}
walk(path.join(root, "assets"));
const meta = {};
for (const [src, file] of Object.entries(out).sort()) {
  const img = sharp(file);
  const { width, height } = await img.metadata();
  const blur = await img.resize(12).webp({ quality: 40 }).toBuffer();
  meta[src] = { w: width, h: height, blur: `data:image/webp;base64,${blur.toString("base64")}` };
}
fs.writeFileSync(path.join(process.cwd(), "content/image-meta.json"), JSON.stringify(meta, null, 0));
console.log(`image-meta: ${Object.keys(meta).length} images`);
