const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const sourceFolder = "../Question_1";
const outputFile = "./folder.gz";

const gzip = zlib.createGzip();
const output = fs.createWriteStream(outputFile);

let folderContent = "";

fs.readdirSync(sourceFolder).forEach((file) => {
  const filePath = path.join(sourceFolder, file);

  if (fs.statSync(filePath).isFile()) {
    folderContent += `\n----- ${file} -----\n`;
    folderContent += fs.readFileSync(filePath, "utf8");
  }
});

const inputStream = require("stream").Readable.from([folderContent]);

inputStream
  .pipe(gzip)
  .pipe(output)
  .on("finish", () => {
    console.log("Folder compressed successfully into folder.gz");
  });
