import process from "node:process";
import Cli from "./modules/cli.js";
import { homedir } from "os";

const username = process.argv
  .slice(2)
  .find((arg) => arg.includes("--username="))
  ?.replace("--username=", "");
const cli = new Cli(homedir(), username);
cli.start();

process.on("exit", () => {
  cli.stop();
});
