import getAbsolutePath from "../getAbsolutePath.js";
import fs from "node:fs/promises";

export async function rm(filePath, baseDir) {
  try {
    const absoluteFilePath = getAbsolutePath(filePath, baseDir);
    await fs.rm(absoluteFilePath);
  } catch (err) {
    throw err.message === "Invalid input" ? err : new Error("Operation failed");
  }
}
