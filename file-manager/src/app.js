import process from "node:process";
import Cli from "./modules/cli.js";

const username = process.argv
  .slice(2)
  .find((arg) => arg.includes("--username="))
  ?.replace("--username=", "");
const cli = new Cli(username);
cli.start();

process.on("exit", () => {
  cli.stop();
});
