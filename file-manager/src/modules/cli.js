import process from "node:process";
import readline from "readline";
import newDirectory from "./commands/directory.js";
import ls from "./commands/ls.js";
import cat from "./commands/cat.js";
import add from "./commands/add.js";
import mkdir from "./commands/mkdir.js";
import rn from "./commands/rn.js";
import cp from "./commands/cp.js";
import { rm } from "./commands/rm.js";
import mv from "./commands/mv.js";
import os from "./commands/os.js";
import hash from "./commands/hash.js";
import compress from "./commands/compress.js";
import decompress from "./commands/decompress.js";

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
    console.log(
      "if the file path contains spaces, specify the path in the 'path_to_file/directory' format"
    );
  }

  stop() {
    this.#reader.close();
    console.log(`Thank you for using File Manager, ${this.#username}, goodbye!`);
  }

  async #handlingInput(received) {
    try {
      if (typeof received === "string") {
        const params = this.#getParams(received);
        const command = params[0];
        switch (command) {
          case "up": {
            this.#directory = await newDirectory("../", this.#directory);
            break;
          }
          case "cd": {
            if (params[1] === undefined) {
              break;
            }
            this.#directory = await newDirectory(params[1], this.#directory);
            break;
          }
          case "ls": {
            console.table(await ls(this.#directory));
            break;
          }
          case "cat": {
            if (params[1] === undefined) {
              break;
            }
            await cat(params[1], this.#directory);
            break;
          }
          case "add": {
            if (params[1] === undefined) {
              break;
            }
            await add(params[1], this.#directory);
            break;
          }
          case "mkdir": {
            if (params[1] === undefined) {
              break;
            }
            await mkdir(params[1], this.#directory);
            break;
          }
          case "rn": {
            if (params[1] === undefined || params[2] === undefined) {
              break;
            }
            await rn(params[1], params[2], this.#directory);
            break;
          }
          case "cp": {
            if (params[1] === undefined || params[2] === undefined) {
              break;
            }
            await cp(params[1], params[2], this.#directory);
            break;
          }
          case "mv": {
            if (params[1] === undefined || params[2] === undefined) {
              break;
            }
            await mv(params[1], params[2], this.#directory);
            break;
          }
          case "rm": {
            if (params[1] === undefined) {
              break;
            }
            await rm(params[1], this.#directory);
            break;
          }
          case "os": {
            if (params[1] === undefined) {
              break;
            }
            os(params[1]);
            break;
          }
          case "hash": {
            if (params[1] === undefined) {
              break;
            }
            console.log(await hash(params[1], this.#directory));
            break;
          }
          case "compress": {
            if (params[1] === undefined || params[2] === undefined) {
              break;
            }
            await compress(params[1], params[2], this.#directory);
            break;
          }
          case "decompress": {
            if (params[1] === undefined || params[2] === undefined) {
              break;
            }
            await decompress(params[1], params[2], this.#directory);
            break;
          }
          case ".exit":
            process.exit();
            break;
          default:
            throw new Error("Invalid input");
        }
        this.printDirectory();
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

  #getParams(received) {
    const parsedReceived = received.split(" ");
    let result = [parsedReceived[0]];
    const params = parsedReceived.slice(1).join(" ").trim();
    if (received.includes("'")) {
      params.split("'").forEach((element) => {
        if (element.length > 0 && element !== " ") {
          result.push(element.trim());
        }
      });
    } else {
      result = result.concat(parsedReceived.slice(1));
    }
    return result;
  }
}
