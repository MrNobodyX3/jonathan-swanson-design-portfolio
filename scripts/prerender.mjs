import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const serverDir = path.join(distDir, "server");
const indexPath = path.join(distDir, "index.html");
const serverEntryPath = path.join(serverDir, "entry-server.js");

const { render } = await import(pathToFileURL(serverEntryPath).href);
const appHtml = render();
const template = await readFile(indexPath, "utf8");

const rootMarker = '<div id="root"></div>';
if (!template.includes(rootMarker)) {
  throw new Error(`Could not find ${rootMarker} in ${indexPath}`);
}

const prerendered = template.replace(
  rootMarker,
  `<div id="root">${appHtml}</div>`,
);

await writeFile(indexPath, prerendered, "utf8");
await rm(serverDir, { recursive: true, force: true });

console.log(
  `Prerendered ${appHtml.length.toLocaleString()} bytes into dist/index.html and removed dist/server/.`,
);
