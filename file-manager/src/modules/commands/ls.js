import fs from "node:fs/promises";
import path from "node:path";

export default async function ls(pathToDir) {
  try {
    const result = [];
    const files = await fs.readdir(pathToDir);
    const filesStats = await Promise.all(
      files.map((file) => {
        return fs.stat(path.join(pathToDir, file));
      })
    );
    filesStats.forEach((stat, index) => {
      result.push({ name: files[index], type: stat.isDirectory() ? "directory" : "file" });
    });
    return result;
  } catch (err) {
    throw new Error("Operation failed");
  }
}
