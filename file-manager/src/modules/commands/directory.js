import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "url";

export async function newDirectory(pathToDir, currentPath) {
  try {
    const normalizedPath = path.normalize(pathToDir);
    const result = path.isAbsolute(normalizedPath) ? normalizedPath : path.join(currentPath, normalizedPath);
    console.log(pathToDir, result);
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
