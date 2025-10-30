import process from "node:process";
import readline from "readline";
import { newDirectory } from "./commands/directory.js";

export default class Cli {
  #directory = "";
  #reader = readline.createInterface(process.stdin, process.stdout);
  #username = "Guest";
  constructor(dirname, username) {
    this.#directory = dirname;
    if (username) {
      this.#username = username;
    }
  }

  start() {
    console.log(`Welcome to the File Manager, ${this.#username}!`);
    this.#reader.on("line", async (received) => {
      await this.#handlingInput(received);
    });
    this.printDirectory();
  }

  stop() {
    this.#reader.close();
    console.log(`Thank you for using File Manager, ${this.#username}, goodbye!`);
  }

  async #handlingInput(received) {
    try {
      if (typeof received == "string") {
        const parsedReceived = received.split(" ");
        const command = parsedReceived[0];
        switch (command) {
          case "up": {
            console.log("up");
            break;
          }
          case "cd": {
            console.log(parsedReceived.slice(1).join(' '));
            this.#directory = await newDirectory(parsedReceived.slice(1).join(' '), this.#directory);
            console.log(this.#directory);
            break;
          }
          case "ls": {
            console.log("ls");
            break;
          }
          case ".exit":
            process.exit();
          default:
            throw new Error("Invalid input");
        }
      } else {
        throw new Error("Invalid input");
      }
    } catch (err) {
      console.log(err.message);
    }
  }
  printDirectory() {
    console.log(`You are currently in ${this.#directory}`);
  }
}
