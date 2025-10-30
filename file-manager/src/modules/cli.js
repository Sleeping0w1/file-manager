import process from "node:process";
import readline from "readline";

export default class Cli {
  #reader = readline.createInterface(process.stdin, process.stdout);
  #username = "Guest";
  constructor(username) {
    if (username) {
      this.#username = username;
    }
  }

  start() {
    console.log(`Welcome to the File Manager, ${this.#username}!`);
    this.#reader.on("line", (received) => {
      this.#handlingInput(received);
    });
  }

  stop() {
    this.#reader.close();
    console.log(`Thank you for using File Manager, ${this.#username}, goodbye!`);
  }

  #handlingInput(received) {
    if (typeof received == "string") {
      switch (received) {
        case ".exit":
          process.exit();
        default:
          this.#logError();
      }
    } else {
      this.#logError();
    }
  }

  #logError() {
    console.log("Invalid input");
  }
}
