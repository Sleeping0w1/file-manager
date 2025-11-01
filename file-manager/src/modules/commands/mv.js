import cp from "./cp.js";
import { rm } from "./rm.js";

export default async function mv(filePath, pathToDir, baseDir) {
  try {
    await cp(filePath, pathToDir, baseDir);
    await rm(filePath, baseDir);
  } catch (err) {
    throw err.message === "Invalid input" ? err : new Error("Operation failed");
  }
}
