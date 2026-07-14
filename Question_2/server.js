const http = require("http");
const static = require("node-static");

const fileServer = new static.Server("./public");

const server = http.createServer((req, res) => {
  if (req.url == "/") {
    fileServer.serveFile("/index.html", 200, {}, req, res);
  } else {
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<h1>404: Page Not Found.</h1>");
  }
});

server.listen(8080, (req, res) => {
  console.log("Server is listen from port - 8080");
});
