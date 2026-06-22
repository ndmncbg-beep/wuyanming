const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const sourceDir = path.join(
  process.cwd(),
  "public",
  "assets",
  "brief",
  "products",
  "led-radiator"
);
const targetDir = path.join(
  process.cwd(),
  "public",
  "assets",
  "brief",
  "products",
  "led-radiator-display"
);

async function main() {
  fs.mkdirSync(targetDir, { recursive: true });
  const files = fs
    .readdirSync(sourceDir)
    .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

  for (const file of files) {
    const source = path.join(sourceDir, file);
    const target = path.join(targetDir, file);

    await sharp(source)
      .flatten({ background: "#ffffff" })
      .trim({ background: "#ffffff", threshold: 18 })
      .extend({
        top: 24,
        right: 24,
        bottom: 24,
        left: 24,
        background: "#ffffff"
      })
      .png()
      .toFile(target);
  }

  console.log(`Prepared ${files.length} LED radiator gallery images.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
