import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import react from "@vitejs/plugin-react";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const serverDir = path.join(distDir, "server");
const indexPath = path.join(distDir, "index.html");
const serverEntryPath = path.join(serverDir, "entry-server.js");

await build({
  root: rootDir,
  configFile: false,
  logLevel: "silent",
  plugins: [react()],
  build: {
    ssr: path.join(rootDir, "src", "entry-server.tsx"),
    outDir: serverDir,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: "entry-server.js",
      },
    },
  },
});

try {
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
  console.log(
    `Prerendered ${appHtml.length.toLocaleString()} bytes into dist/index.html.`,
  );
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
