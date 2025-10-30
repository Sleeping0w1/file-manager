import path from "node:path";
import fs from "node:fs/promises";
export async function newDirectory(pathToDir, currentPath) {
  try {
    let result = path.isAbsolute(pathToDir) ? pathToDir : path.join(currentPath, pathToDir);
    console.log(result);
    await fs.access(result, fs.constants.F_OK);
    return result;
  } catch (error) {
    throw new Error("Operation failed");
  }
}
