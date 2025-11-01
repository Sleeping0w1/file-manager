import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import zlib from "node:zlib";
import getAbsolutePath from "../getAbsolutePath.js";

export default async function decompress(filePath, destinationPath, baseDir) {
  try {
    const absoluteFilePath = getAbsolutePath(filePath, baseDir);
    const absoluteDestinationPath = getAbsolutePath(destinationPath, baseDir);
    return await pipeline(
      createReadStream(absoluteFilePath),
      zlib.createBrotliDecompress(),
      createWriteStream(absoluteDestinationPath)
    );
  } catch (err) {
    throw err.message === "Invalid input" ? err : new Error("Operation failed");
  }
}
