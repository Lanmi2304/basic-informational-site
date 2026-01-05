import http from "http";
import fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = 8080;

const readFile = (
  res: http.ServerResponse,
  fileName: string,
  statusCode: number
) => {
  const filePath = path.join(__dirname, "views", fileName);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end("<h1>500 Internal Server Error</h1>");
      return;
    }
    res.writeHead(statusCode);
    return res.end(data);
  });
};

const app = http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "text/html");
    if (req.url === "/") {
      readFile(res, "index.html", 200);
      return;
    }

    if (req.url === "/about") {
      readFile(res, "about.html", 200);
      return;
    }

    if (req.url === "/contact-me") {
      readFile(res, "contact-me.html", 200);
      return;
    }

    readFile(res, "404.html", 404);
  })
  .listen(port);
