import sharp from "sharp";
import path from "node:path";
import { readFile, copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "img/IMG_20261012_060714.jpg");
const pub = path.join(root, "public");

const readLogo = async (filename) => {
  const source = await readFile(path.join(pub, "brand", filename), "utf8");
  return source.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
};
const symbol = await readLogo("hroub-symbol.svg");
const wordmark = await readLogo("hroub-wordmark.svg");

function shareArtwork(width, height, symbolWidth, symbolY, wordmarkWidth, wordmarkY) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="#000"/>
    <g transform="translate(${(width-symbolWidth)/2} ${symbolY}) scale(${symbolWidth/333})">${symbol}</g>
    <g transform="translate(${(width-wordmarkWidth)/2} ${wordmarkY}) scale(${wordmarkWidth/932})">${wordmark}</g>
  </svg>`;
}

await sharp(src)
  .rotate()
  .resize(1200, 1200, { fit: "cover", position: "attention" })
  .webp({ quality: 88 })
  .toFile(path.join(pub, "mohammad-hroub-portrait.webp"));

await sharp(src)
  .rotate()
  .resize(1200, 1200, { fit: "cover", position: "attention" })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(path.join(pub, "mohammad-hroub-portrait.jpg"));

await sharp(Buffer.from(shareArtwork(1200, 630, 275, 102, 470, 405)))
  .png()
  .toFile(path.join(pub, "hroub-share.png"));

await sharp(Buffer.from(shareArtwork(1200, 1200, 545, 220, 808, 788)))
  .png()
  .toFile(path.join(pub, "hroub-share-square.png"));

await sharp(path.join(pub, "hroub-share.png"))
  .webp({ quality: 95 })
  .toFile(path.join(pub, "hroub-share.webp"));

// Preserve legacy URLs for already-shared links that might still request them.
await copyFile(path.join(pub, "hroub-share.png"), path.join(pub, "og.png"));
await copyFile(path.join(pub, "hroub-share.webp"), path.join(pub, "og.webp"));

console.log("SEO images written to public/");
