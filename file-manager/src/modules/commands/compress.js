import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import zlib from "node:zlib";
import getAbsolutePath from "../getAbsolutePath.js";

export default async function compress(filePath, destinationPath, baseDir) {
  const absoluteFilePath = getAbsolutePath(filePath, baseDir);
  const absoluteDestinationPath = getAbsolutePath(destinationPath, baseDir);
  return pipeline(
    createReadStream(absoluteFilePath),
    zlib.createBrotliCompress(),
    createWriteStream(absoluteDestinationPath)
  );
}
