import path from "node:path";

/**
 * Преобразует путь в абсолютный формат
 * @function getAbsolutePath
 * @param {string} targetPath - Целевой путь (может быть абсолютным или относительным)
 * @param {string} baseDir - Базовый директорий для разрешения относительных путей
 * @returns {string} Абсолютный путь
 */
export default function getAbsolutePath(targetPath, baseDir) {
  try {
    return path.isAbsolute(targetPath) ? targetPath : path.join(baseDir, targetPath);
  } catch {
    throw new Error("Invalid input");
  }
}
