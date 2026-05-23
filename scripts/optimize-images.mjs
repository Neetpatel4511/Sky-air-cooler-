import sharp from "sharp";

const images = [
  ["public/products/cooler-02.png", "public/products/cooler-02.webp"],
  ["public/products/cooler-67.png", "public/products/cooler-67.webp"],
  ["public/products/earth-air-cooler.png", "public/products/earth-air-cooler.webp"],
  ["public/products/exhaust-fan-1460-nylon.png", "public/products/exhaust-fan-1460-nylon.webp"],
  ["public/products/cooler-002.png", "public/products/cooler-002.webp"],
];

for (const [input, output] of images) {
  await sharp(input)
    .resize({ width: 1300, height: 1300, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(output);
  const meta = await sharp(output).metadata();
  console.log(`${output} ${meta.width}x${meta.height}`);
}
