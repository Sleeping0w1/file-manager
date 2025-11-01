import fs from "node:fs";
import getAbsolutePath from "../getAbsolutePath.js";
import { stdout } from "node:process";

export default async function cat(file, baseDir) {
  return new Promise((resolve, reject) => {
    const readableStream = fs.createReadStream(getAbsolutePath(file, baseDir));
    readableStream.pipe(stdout);
    readableStream.on("end", () => {
      console.log("\n");
      resolve();
    });
    readableStream.on("error", () => {
      reject(new Error("Operation failed"));
    });
  });
}
