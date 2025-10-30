import process from "node:process";
import readline from "readline";

const reader = readline.createInterface(process.stdin, process.stdout);

const username = "Test";
console.log(`Welcome to the File Manager, ${username}!`);

reader.on('line', () => {
  // handling
});

process.on("exit", () => {
  reader.close();
  console.log(`Thank you for using File Manager, ${username}, goodbye!`);
});
