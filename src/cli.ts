import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { categorize, parseStatement, renderMarkdown, summarize, validateRules } from './core.js';

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.length === 0) {
    console.log('Usage: npm start -- <statement.csv> [--month YYYY-MM] [--rules rules.json] [--out report.md]');
    return;
  }
  const inputPath = args[0] as string;
  const getOption = (name: string): string | undefined => {
    const index = args.indexOf(name);
    return index >= 0 ? args[index + 1] : undefined;
  };
  const month = getOption('--month');
  if (month && !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error('--month must be YYYY-MM.');
  const rulesPath = getOption('--rules') ?? 'rules.json';
  const [csv, rulesText] = await Promise.all([
    readFile(resolve(inputPath), 'utf8'),
    readFile(resolve(rulesPath), 'utf8'),
  ]);
  const transactions = categorize(parseStatement(csv), validateRules(JSON.parse(rulesText) as unknown));
  const months = month ? [month] : [...new Set(transactions.map((item) => item.date.slice(0, 7)))].sort();
  if (months.length === 0) throw new Error('No transactions. Pass --month YYYY-MM for an empty report.');
  const out = getOption('--out');
  if (out && months.length !== 1) throw new Error('--out requires one selected month.');
  for (const value of months) {
    const outputPath = resolve(out ?? 'reports/' + value + '.md');
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, renderMarkdown(summarize(transactions, value)), 'utf8');
    console.log('Wrote ' + outputPath);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
