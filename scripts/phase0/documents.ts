import { readdir } from 'node:fs/promises';
import { join, extname } from 'node:path';

/**
 * Форматы, которые имеет смысл отдавать vision-модели. Фаза 0 работает с тем,
 * что реально присылают брокеры: сканы, факсы и фото с телефона, а не только
 * чистые PDF из TMS.
 */
const SUPPORTED_EXTENSIONS = new Set(['.pdf', '.jpg', '.jpeg', '.png', '.tif', '.tiff']);

export function isSupportedDocument(filename: string): boolean {
  return SUPPORTED_EXTENSIONS.has(extname(filename).toLowerCase());
}

/**
 * Возвращает пути документов в папке, отсортированные по имени, чтобы прогоны
 * были воспроизводимы. Вложенные папки не обходим: в Фазе 0 образцы лежат одной
 * кучей, а порядок важнее иерархии.
 */
export async function listDocuments(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && isSupportedDocument(entry.name))
    .map((entry) => join(directory, entry.name))
    .sort();
}
