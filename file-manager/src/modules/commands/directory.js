import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "url";

export async function newDirectory(pathToDir, currentPath) {
  try {
    const result = path.isAbsolute(pathToDir) ? pathToDir : path.join(currentPath, pathToDir);
    await fs.access(result, fs.constants.F_OK);
    return result;
  } catch (error) {
    throw new Error("Operation failed");
  }
}

export function getStartDirectory() {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  return path.join(...__dirname.split(path.sep).slice(0, 3));
}
