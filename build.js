const fs = require("node:fs/promises");
const path = require("node:path");
const swc = require("@swc/core");

async function main() {
  const root = __dirname;
  const inputFile = path.join(root, "test.js");
  const swcrcPath = path.join(root, ".swcrc");
  const distDir = path.join(root, "dist");
  const outputFile = path.join(distDir, "test.js");

  const swcrc = JSON.parse(await fs.readFile(swcrcPath, "utf8"));

  await fs.mkdir(distDir, { recursive: true });

  const { code } = await swc.transformFile(inputFile, {
    ...swcrc,
    filename: inputFile,
  });

  await fs.writeFile(outputFile, code, "utf8");

  // eslint-disable-next-line no-console
  console.log(`Built: ${path.relative(root, outputFile)}`);
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exitCode = 1;
});


