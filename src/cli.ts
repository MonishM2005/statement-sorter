#!/usr/bin/env node
import { access, readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categorize, parseRulesJson, parseStatement, renderMarkdown, summarize } from './core.js';
import { parseArgs, usage } from './cli-args.js';

async function readText(path: string, label: string): Promise<string> {
  try {
    return await readFile(resolve(path), 'utf8');
  } catch (error) {
    throw new Error('Could not read ' + label + ' "' + path + '": ' + (error instanceof Error ? error.message : String(error)), { cause: error });
  }
}

async function resolveRulesPath(path: string): Promise<string> {
  if (path !== 'rules.json') return resolve(path);
  const localRules = resolve(path);
  try {
    await access(localRules);
    return localRules;
  } catch {
    return resolve(dirname(fileURLToPath(import.meta.url)), '..', 'rules.json');
  }
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  if (options.kind === 'help') {
    console.log(usage());
    return;
  }

  const [csv, rulesText] = await Promise.all([
    readText(options.input, 'statement CSV'),
    readText(await resolveRulesPath(options.rules), 'rules file'),
  ]);
  const transactions = categorize(parseStatement(csv), parseRulesJson(rulesText));
  const months = options.month ? [options.month] : [...new Set(transactions.map((item) => item.date.slice(0, 7)))].sort();
  if (months.length === 0) throw new Error('No transactions. Pass --month YYYY-MM for an empty report.');
  if (options.output && months.length !== 1) throw new Error('--out requires one selected month or an input containing one month.');
  for (const month of months) {
    const outputPath = resolve(options.output ?? 'reports/' + month + '.md');
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, renderMarkdown(summarize(transactions, month)), 'utf8');
    console.log('Wrote ' + outputPath);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});