import http from "http";
import fs from "fs";

const port = 8080;

const app = http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "text/html");
    if (req.url === "/") {
      fs.readFile("./src/views/index.html", (err, data) => {
        if (err) {
          res.writeHead(500);
          res.end("<h1>500 Internal Server Error</h1>");
          return;
        }
        res.writeHead(200);
        return res.end(data);
      });
    }

    if (req.url === "/about") {
      fs.readFile("./src/views/about.html", (err, data) => {
        if (err) {
          res.writeHead(500);
          res.end("<h1>500 Internal Server Error</h1>");
          return;
        }
        res.writeHead(200);
        return res.end(data);
      });
    }

    if (req.url === "/contact-me") {
      fs.readFile("./src/views/contact-me.html", (err, data) => {
        if (err) {
          res.writeHead(500);
          res.end("<h1>500 Internal Server Error</h1>");
          return;
        }
        res.writeHead(200);
        return res.end(data);
      });
    }

    fs.readFile("./src/views/404.html", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("<h1>500 Internal Server Error</h1>");
        return;
      }
      res.writeHead(404);
      return res.end(data);
    });
  })
  .listen(port);
