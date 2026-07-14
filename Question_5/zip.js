const fs = require("fs");
const zlib = require("zlib");

const inputFile = "../Question_4/folder.gz";
const outputFile = "./extracted.txt";

const gunzip = zlib.createGunzip();

const input = fs.createReadStream(inputFile);
const output = fs.createWriteStream(outputFile);

input
  .pipe(gunzip)
  .pipe(output)
  .on("finish", () => {
    console.log("File extracted successfully.");
  })
  .on("error", (err) => {
    console.error("Extraction failed:", err);
  });
