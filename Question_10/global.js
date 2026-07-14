console.log("Current File:", __filename);
console.log("Current Directory:", __dirname);

console.log("Arguments:");

process.argv.forEach((arg) => {
  console.log(arg);
});

setTimeout(() => {
  console.log("Executed after 2 seconds");
}, 2000);
