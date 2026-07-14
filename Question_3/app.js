const Chatbot = require("./chatbot");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("College Information Chatbot Started");
console.log("Type 'exit' to quit");

rl.setPrompt("You ==> ");
rl.prompt();

rl.on("line", (message) => {
  if (message.toLowerCase() === "exit") {
    rl.close();
    return;
  }

  console.log("Bot ==> " + Chatbot.ChatbotReply(message));
  rl.prompt();
});

rl.on("close", () => {
  console.log("Goodbye!");
  process.exit(0);
});
