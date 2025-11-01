import fs from "node:fs/promises";
import path from "node:path";

export default async function add(fileName, currentDir) {
  try {
    console.log(path.join(currentDir, fileName));
    await fs.writeFile(path.join(currentDir, fileName), "", { flag: "wx" });
  } catch (err) {
    if (err.code === "EEXIST") {
      throw new Error("Operation failed");
    }
  }
}
