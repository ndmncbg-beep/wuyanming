import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const port = 4173;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

function cleanPath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  return normalize(decoded).replace(/^(\.\.[/\\])+/, "");
}

createServer(async (req, res) => {
  try {
    const safePath = cleanPath(req.url || "/");
    let filePath;
    if (safePath.startsWith("/assets/")) {
      filePath = join(root, "public", safePath);
    } else if (safePath === "/preview.css") {
      filePath = join(root, "static-preview", "preview.css");
    } else {
      filePath = join(root, "static-preview", "index.html");
    }
    const data = await readFile(filePath);
    res.writeHead(200, { "Content-Type": types[extname(filePath)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}).listen(port, () => {
  console.log(`Ningbo Target preview: http://localhost:${port}`);
});
