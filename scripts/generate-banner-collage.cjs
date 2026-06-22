const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const sourceDir = path.resolve(
  "C:/",
  "Users",
  "ASUS",
  "Desktop",
  "\u5916\u8d38\u72ec\u7acb\u7ad9\u4fe1\u606f\u8d44\u6599"
);

const bannerGroups = [
  {
    output: "public/assets/brief/banner-product-collage.jpg",
    accent: "#f5b400",
    files: [
      "product-Aluminium die casting parts03-white-bg.png.jpg",
      "product-Aluminium die casting parts26-white-bg.png.jpg",
      "product-Lamp Heatsink03-white-bg.png.JPG",
      "product-Aluminium die casting parts13-white-bg.png.jpg"
    ],
    positions: [
      { left: 1010, top: 98, width: 430, height: 330 },
      { left: 1370, top: 170, width: 420, height: 320 },
      { left: 960, top: 500, width: 450, height: 330 },
      { left: 1390, top: 515, width: 430, height: 310 }
    ]
  }
];

async function cropProduct(file, box) {
  const input = path.join(sourceDir, file);
  const image = sharp(input).removeAlpha().flatten({ background: "#ffffff" });
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  let minX = info.width;
  let minY = info.height;
  let maxX = 0;
  let maxY = 0;
  let found = false;

  for (let y = 0; y < info.height; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      const index = (y * info.width + x) * info.channels;
      const r = data[index];
      const g = data[index + 1];
      const b = data[index + 2];

      if (r < 246 || g < 246 || b < 246) {
        found = true;
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  const extract = found ? paddedExtract(info, minX, minY, maxX, maxY) : undefined;
  return transparentProductPng(input, box, extract);
}

function paddedExtract(info, minX, minY, maxX, maxY) {
  const pad = Math.round(Math.min(info.width, info.height) * 0.025);
  const left = Math.max(0, minX - pad);
  const top = Math.max(0, minY - pad);
  const right = Math.min(info.width - 1, maxX + pad);
  const bottom = Math.min(info.height - 1, maxY + pad);

  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

async function transparentProductPng(input, box, extract) {
  const pipeline = extract ? sharp(input).extract(extract) : sharp(input);
  const { data, info } = await pipeline
    .resize({
      width: box.width,
      height: box.height,
      fit: "contain",
      background: { r: 255, g: 255, b: 255, alpha: 0 }
    })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r > 246 && g > 246 && b > 246) data[i + 3] = 0;
  }

  return sharp(data, { raw: info }).png().toBuffer();
}

function backgroundSvg(accent) {
  return `
    <svg width="1920" height="900" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="base" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0d0d0d"/>
          <stop offset=".52" stop-color="#1d1d1d"/>
          <stop offset="1" stop-color="#080808"/>
        </linearGradient>
        <radialGradient id="glow" cx=".78" cy=".22" r=".78">
          <stop offset="0" stop-color="${accent}" stop-opacity=".34"/>
          <stop offset=".46" stop-color="${accent}" stop-opacity=".12"/>
          <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1920" height="900" fill="url(#base)"/>
      <rect width="1920" height="900" fill="url(#glow)"/>
      <path d="M0 695 C390 610 760 730 1080 650 C1430 562 1640 610 1920 505 L1920 900 L0 900 Z" fill="${accent}" opacity=".13"/>
      <path d="M0 138 H1920" stroke="${accent}" stroke-opacity=".13"/>
      <path d="M0 760 H1920" stroke="#fff" stroke-opacity=".06"/>
    </svg>
  `;
}

async function generateBanner(group) {
  const composites = [];

  for (let index = 0; index < group.files.length; index += 1) {
    const file = group.files[index];
    const position = group.positions[index];
    const fullPath = path.join(sourceDir, file);
    if (!fs.existsSync(fullPath)) {
      console.warn(`Missing product image: ${file}`);
      continue;
    }

    const input = await cropProduct(file, position);
    composites.push({ input, left: position.left, top: position.top });
  }

  await sharp(Buffer.from(backgroundSvg(group.accent)))
    .composite(composites)
    .jpeg({ quality: 91 })
    .toFile(group.output);

  return { output: group.output, products: composites.length };
}

async function main() {
  const results = [];
  for (const group of bannerGroups) results.push(await generateBanner(group));
  console.log(JSON.stringify(results));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
