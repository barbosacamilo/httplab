import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uiDir = path.join(__dirname, "ui");

const htmlFile = fs.readFileSync(path.join(uiDir, "index.html"), "utf8");
const indexJsFile = fs.readFileSync(path.join(uiDir, "index.js"), "utf8");
const makeRequestFile = fs.readFileSync(path.join(uiDir, "make-request.js"), "utf8");
const validationsFile = fs.readFileSync(path.join(uiDir, "validations.js"), "utf8");

const server = http.createServer((req, res) => {
  const method = req.method;
  const urlPath = req.url;

  if (method === "GET" && urlPath === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(htmlFile);
    return;
  }

  if (method === "GET" && urlPath === "/index.js") {
    res.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" });
    res.end(indexJsFile);
    return;
  }

  if (method === "GET" && urlPath === "/make-request.js") {
    res.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" });
    res.end(makeRequestFile);
    return;
  }

  if (method === "GET" && urlPath === "/validations.js") {
    res.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" });
    res.end(validationsFile);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

export function runServer(port) {
  const hostname = "localhost";
  server.listen(port, hostname, () => {
    console.log(`Server running on: http://${hostname}:${port}`);
  });
}
