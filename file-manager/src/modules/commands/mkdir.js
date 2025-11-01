import fs from "node:fs/promises";
import path from "node:path";

export default async function mkdir(name, currentDir) {
  try {
    await fs.mkdir(path.join(currentDir, name));
  } catch {
    throw new Error("Operation failed");
  }
}
