/**
 * Скрипт Фазы 0.
 *
 * Задача — прогнать папку с реальными документами через vision-модель со
 * structured output и напечатать JSON по каждому. Ни базы, ни почты, ни
 * интерфейса: результат читает человек и руками заполняет таблицу сверки.
 *
 * Сейчас здесь только обход папки. Классификация и извлечение — следующая
 * задача, см. docs/phase-0.md.
 *
 *   npm run phase0 -- ./samples
 */
import { listDocuments } from './documents';

async function main(): Promise<void> {
  const directory = process.argv[2];

  if (!directory) {
    console.error('Укажи папку с документами: npm run phase0 -- ./samples');
    process.exitCode = 1;
    return;
  }

  let documents: string[];
  try {
    documents = await listDocuments(directory);
  } catch (error) {
    console.error(`Не удалось прочитать папку ${directory}:`, error);
    process.exitCode = 1;
    return;
  }

  if (documents.length === 0) {
    console.error(`В ${directory} нет документов поддерживаемых форматов.`);
    process.exitCode = 1;
    return;
  }

  console.log(`Документов к обработке: ${documents.length}`);
  for (const path of documents) {
    console.log(`  ${path}`);
  }

  // TODO(фаза 0): для каждого документа — классификация дешёвой моделью
  // (rate_confirmation | carrier_invoice | bol | pod | unknown), затем
  // извлечение по соответствующей схеме с обязательной цитатой-источником и
  // уверенностью на каждое поле. Печать JSON в консоль.
  console.log('\nИзвлечение ещё не реализовано — см. docs/phase-0.md.');
}

await main();
