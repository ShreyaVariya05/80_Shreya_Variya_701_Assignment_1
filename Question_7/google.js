const http = require("http");

http
  .createServer(async (req, res) => {
    if (req.url === "/google") {
      try {
        const response = await fetch("https://www.google.com");
        const data = await response.text();

        res.writeHead(200, {
          "Content-Type": "text/html",
        });

        res.end(data);
      } catch (err) {
        res.end(err.toString());
      }
    }
  })
  .listen(3000);

console.log("Server is listen from port - 3000.");
