import {
  readdirSync,
  copyFileSync,
  mkdirSync,
  writeFileSync,
  existsSync,
  statSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = path.resolve(root, "../images_kairos/imagenes_galeria");
const destination = path.join(root, "public/images/galeria");
const thumbnails = path.join(destination, "miniaturas");
mkdirSync(thumbnails, { recursive: true });
const files = readdirSync(source)
  .filter((name) => /\.(jpe?g|png|webp|avif)$/i.test(name))
  .sort();
const titles = {
  "kampa3lapaz.jpg": "Kampa 3 La Paz",
  "comunidadog.jpg": "Nuestra komunidad",
  "kampasnajo.jpg": "Un encuentro de kampamento",
};
const photos = [];
// Process sequentially so image conversion does not exhaust memory.
for (const [index, name] of files.entries()) {
  const input = path.join(source, name);
  const thumb = path.join(thumbnails, name + ".webp");
  const output = path.join(destination, name);
  const modified = Math.max(
    statSync(input).mtimeMs,
    statSync(fileURLToPath(import.meta.url)).mtimeMs,
  );
  if (
    !existsSync(thumb) ||
    !existsSync(output) ||
    statSync(thumb).mtimeMs < modified ||
    statSync(output).mtimeMs < modified
  ) {
    await sharp(input)
      .rotate()
      .resize(800, 800, { fit: "cover" })
      .webp({ quality: 90 })
      .toFile(thumb);
    await sharp(input)
      .rotate()
      .resize({
        width: 1920,
        height: 1920,
        fit: "inside",
        withoutEnlargement: true,
      })
      .toFile(output);
  }
  photos.push({
    src: "/images/galeria/" + encodeURIComponent(name),
    thumbnail:
      "/images/galeria/miniaturas/" + encodeURIComponent(name) + ".webp",
    title: titles[name] || `Momentos de Kairós · ${index + 1}`,
  });
}
writeFileSync(
  path.join(root, "src/gallery.json"),
  JSON.stringify(photos, null, 2) + "\n",
);
copyFileSync(
  path.resolve(source, "../imagen_inicio.jpg"),
  path.join(root, "public/images/hero-original.jpg"),
);
copyFileSync(
  path.join(destination, "kampasnajo.jpg"),
  path.join(root, "public/images/gathering.jpg"),
);
console.log(
  `Galería sincronizada: ${photos.length} fotografías con miniaturas.`,
);
