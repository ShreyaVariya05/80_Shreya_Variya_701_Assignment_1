const fs = require("fs");
const util = require("util");

const unlinkPromise = util.promisify(fs.unlink);

unlinkPromise("test.txt")
  .then(() => {
    console.log("File Deleted");
  })
  .catch((err) => {
    console.log(err);
  });
