import { createReadStream } from "node:fs";
import { createHash } from "node:crypto";
import getAbsolutePath from "../getAbsolutePath.js";

export default async function hash(filePath, baseDir) {
  try {
    const hash = createHash("sha256");
    const file = createReadStream(getAbsolutePath(filePath, baseDir));

    hash.setEncoding("hex");
    return new Promise((resolve, reject) => {
      let result = "";
      hash.on("data", (data) => {
        result += data;
      });

      hash.on("end", () => {
        resolve(result);
      });
      hash.on("error", () => {
        reject(new Error("Operation failed"));
      });

      file.pipe(hash);
    });
  } catch (err) {
    throw err.message === "Invalid input" ? err : new Error("Operation failed");
  }
}
