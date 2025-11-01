import getAbsolutePath from "../getAbsolutePath.js";
import path from "node:path";
import fs from "node:fs";
import fsPromises from "node:fs/promises";

export default async function cp(filePath, pathToDir, baseDir) {
  try {
    const absoluteFilePath = getAbsolutePath(filePath, baseDir);
    const destination = path.join(
      getAbsolutePath(pathToDir, baseDir),
      path.basename(absoluteFilePath)
    );
    try {
      await fsPromises.access(destination);
      throw new Error("Operation failed");
    } catch (err) {
      if (err.code !== "ENOENT") {
        throw new Error("Operation failed");
      }
    }
    try {
      return new Promise((resolve, reject) => {
        const readableStream = fs.createReadStream(absoluteFilePath);
        const writableStream = fs.createWriteStream(destination);

        readableStream.on("error", () => reject(new Error("Operation failed")));
        writableStream.on("error", () => reject(new Error("Operation failed")));

        readableStream.pipe(writableStream);
        writableStream.on("finish", resolve);
      });
    } catch {
      throw new Error("Operation failed");
    }
  } catch (err) {
    if (err.message === "Operation failed") {
      throw err;
    }
    throw new Error("Invalid input");
  }
}
