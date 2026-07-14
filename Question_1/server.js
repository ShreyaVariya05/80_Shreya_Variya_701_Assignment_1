const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    fs.readFile("index.html", (err, data) => {
      res.writeHead(200, { "content-type": "text/html" });
      res.end(data);
    });
  } else if (req.url == "/gethello" && req.method == "GET") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Hello Node JS!!");
  } else {
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<h1>404: Page Not Found.</h1>");
  }
});

server.listen(8080, (req, res) => {
  console.log("Server is listen from port - 8080");
});
