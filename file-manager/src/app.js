import process from "node:process";
import Cli from "./modules/cli.js";

const username = "Test";
const cli = new Cli(username);
cli.start();

process.on("exit", () => {
  cli.stop();
});
