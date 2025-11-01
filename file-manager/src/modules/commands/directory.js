import fs from "node:fs/promises";
import getAbsolutePath from "../getAbsolutePath.js";

export default async function newDirectory(pathToDir, currentPath) {
  try {
    const result = getAbsolutePath(pathToDir, currentPath);
    await fs.access(result, fs.constants.F_OK);
    return result;
  } catch (error) {
    throw new Error("Operation failed");
  }
}
