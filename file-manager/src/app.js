import process from "node:process";
import Cli from "./modules/cli.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const username = process.argv
  .slice(2)
  .find((arg) => arg.includes("--username="))
  ?.replace("--username=", "");
const cli = new Cli(__dirname, username);
cli.start();

process.on("exit", () => {
  cli.stop();
});
