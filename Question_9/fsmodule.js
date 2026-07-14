const fs = require("fs");

fs.writeFileSync("sample.txt", "Hello Node");

console.log(fs.readFileSync("sample.txt", "utf8"));

fs.appendFileSync("sample.txt", "\nNew Data");

fs.renameSync("sample.txt", "newsample.txt");

console.log("Done");
