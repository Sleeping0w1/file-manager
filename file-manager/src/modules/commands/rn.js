import fs from "node:fs/promises";
import path from "path";
import getAbsolutePath from "../getAbsolutePath.js";

export default async function rn(oldPath, newName, baseDir) {
  console.log(arguments);
  const oldAbsolutePath = getAbsolutePath(oldPath, baseDir);
  const newAbsolutePath = path.join(path.dirname(oldAbsolutePath), newName);
  try {
    await fs.access(newAbsolutePath);
    throw new Error("Operation failed");
  } catch (err) {
    if (err.code === "ENOENT") {
      try {
        await fs.rename(oldAbsolutePath, newAbsolutePath);
      } catch {
        throw new Error("Operation failed");
      }
    } else {
      throw err;
    }
  }
}
