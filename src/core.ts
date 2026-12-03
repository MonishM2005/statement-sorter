import { parse } from 'csv-parse/sync';

export interface Rule { keyword: string; category: string }
export interface Transaction { date: string; description: string; amountCents: bigint; category: string | null }
export interface Summary {
  month: string;
  transactions: Transaction[];
  categoryTotals: { category: string; count: number; debitCents: bigint; creditCents: bigint; netCents: bigint }[];
  totalDebitCents: bigint;
  totalCreditCents: bigint;
  totalCents: bigint;
  uncategorized: Transaction[];
  duplicateGroups: Transaction[][];
}

export function parseStatement(csv: string): Omit<Transaction, 'category'>[] {
  let rows: string[][];
  try {
    rows = parse(csv, { bom: true, skip_empty_lines: true }) as string[][];
  } catch (error) {
    throw new Error('Invalid CSV: ' + (error instanceof Error ? error.message : String(error)), { cause: error });
  }
  if (rows.length === 0) throw new Error('CSV is empty; expected a header row.');
  const headers = (rows[0] ?? []).map((header) => header.trim().toLowerCase());
  const requiredHeaders = ['date', 'description', 'amount'];
  const duplicate = requiredHeaders.find((name) => headers.filter((header) => header === name).length > 1);
  if (duplicate) throw new Error('CSV must not contain duplicate ' + duplicate + ' headers.');
  const indexes = requiredHeaders.map((name) => headers.indexOf(name));
  if (indexes.some((index) => index < 0)) throw new Error('CSV must include date, description, and amount headers.');
  return rows.slice(1).map((row, i) => {
    const date = (row[indexes[0] as number] ?? '').trim();
    const description = (row[indexes[1] as number] ?? '').trim();
    const text = (row[indexes[2] as number] ?? '').trim();
    const parsedDate = new Date(date + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsedDate.valueOf()) || parsedDate.toISOString().slice(0, 10) !== date) {
      throw new Error('Row ' + (i + 2) + ': date must be a real YYYY-MM-DD date.');
    }
    const amountPattern = /^(?:[+-]?\d+(?:\.\d{1,2})?|[+-]?\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|[+-]?\d{1,2}(?:,\d{2})*,\d{3}(?:\.\d{1,2})?)$/;
    if (!amountPattern.test(text)) throw new Error('Row ' + (i + 2) + ': amount must be numeric, optionally grouped, with at most two decimal places.');
    const normalizedAmount = text.replaceAll(',', '');
    const negative = normalizedAmount.startsWith('-');
    const unsignedAmount = normalizedAmount.replace(/^[+-]/, '');
    const [rawWhole = '0', fraction = ''] = unsignedAmount.split('.');
    const whole = rawWhole.replace(/^0+(?=\d)/, '');
    if (whole.length > 14) throw new Error('Row ' + (i + 2) + ': amount is outside the supported range.');
    const absoluteCents = BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0') || '0');
    if (absoluteCents > BigInt(Number.MAX_SAFE_INTEGER)) {
      throw new Error('Row ' + (i + 2) + ': amount is outside the supported range.');
    }
    const amountCents = negative ? -absoluteCents : absoluteCents;
    return { date, description, amountCents };
  });
}

export function validateRules(input: unknown): Rule[] {
  if (!Array.isArray(input)) throw new Error('Rules must be a JSON array.');
  return input.map((item: unknown, i: number) => {
    if (typeof item !== 'object' || item === null) throw new Error('Rule ' + (i + 1) + ' must be an object.');
    const value = item as Record<string, unknown>;
    if (typeof value.keyword !== 'string' || !value.keyword.trim() || typeof value.category !== 'string' || !value.category.trim()) {
      throw new Error('Rule ' + (i + 1) + ' needs non-empty keyword and category strings.');
    }
    return { keyword: value.keyword.trim(), category: value.category.trim() };
  });
}


export function parseRulesJson(text: string): Rule[] {
  let value: unknown;
  try {
    value = JSON.parse(text.replace(/^\uFEFF/, '')) as unknown;
  } catch (error) {
    throw new Error('Rules file contains invalid JSON.', { cause: error });
  }
  return validateRules(value);
}
export function categorize(rows: Omit<Transaction, 'category'>[], rules: Rule[]): Transaction[] {
  return rows.map((row) => {
    const description = row.description.toLocaleUpperCase('en');
    const rule = rules.find((item) => description.includes(item.keyword.toLocaleUpperCase('en')));
    return { ...row, category: rule?.category ?? null };
  });
}

export function summarize(transactions: Transaction[], month: string): Summary {
  const selected = transactions.filter((item) => item.date.startsWith(month + '-'));
  const totals = new Map<string, { count: number; debitCents: bigint; creditCents: bigint; netCents: bigint }>();
  let totalDebitCents = 0n;
  let totalCreditCents = 0n;
  let totalCents = 0n;
  for (const item of selected) {
    const name = item.category ?? 'Uncategorized';
    const current = totals.get(name) ?? { count: 0, debitCents: 0n, creditCents: 0n, netCents: 0n };
    const cents = item.amountCents;
    current.count += 1;
    current.netCents += cents;
    totalCents += cents;
    if (cents < 0n) {
      current.debitCents -= cents;
      totalDebitCents -= cents;
    } else {
      current.creditCents += cents;
      totalCreditCents += cents;
    }
    totals.set(name, current);
  }
  const categoryTotals = [...totals].map(([category, value]) => ({
    category, count: value.count, debitCents: value.debitCents, creditCents: value.creditCents, netCents: value.netCents,
  })).sort((a, b) => a.category.localeCompare(b.category));
  const groups = new Map<string, Transaction[]>();
  for (const item of selected) {
    const key = [item.date, item.description.trim().toLocaleLowerCase('en'), item.amountCents.toString()].join('|');
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return {
    month, transactions: selected, categoryTotals,
    totalDebitCents, totalCreditCents, totalCents,
    uncategorized: selected.filter((item) => item.category === null),
    duplicateGroups: [...groups.values()].filter((group) => group.length > 1),
  };
}

function markdownCell(value: string): string {
  return value.replaceAll('\\', '\\\\').replaceAll('|', '\\|').replace(/[\r\n]+/g, ' ');
}


function formatCents(cents: bigint): string {
  const negative = cents < 0n;
  const absolute = negative ? -cents : cents;
  const rupees = absolute / 100n;
  const paise = (absolute % 100n).toString().padStart(2, '0');
  const formattedRupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(rupees);
  return (negative ? '-' : '') + formattedRupees + '.' + paise;
}

export function renderMarkdown(summary: Summary): string {
  const lines = [
    '# Statement summary: ' + summary.month, '',
    'Transactions: **' + summary.transactions.length + '**', '',
    '> Categories are user-defined labels, not tax classifications or tax advice.', '',
    '## Totals by category', '',
    '| Category | Count | Debits (INR) | Credits (INR) | Net (INR) |', '| --- | ---: | ---: | ---: | ---: |',
    ...summary.categoryTotals.map((item) => '| ' + markdownCell(item.category) + ' | ' + item.count + ' | ' + formatCents(item.debitCents) + ' | ' + formatCents(item.creditCents) + ' | ' + formatCents(item.netCents) + ' |'),
    '| **All categories** | **' + summary.transactions.length + '** | **' + formatCents(summary.totalDebitCents) + '** | **' + formatCents(summary.totalCreditCents) + '** | **' + formatCents(summary.totalCents) + '** |', '',
    '## Transaction ledger', '',
    '| Date | Description | Category | Signed amount (INR) |', '| --- | --- | --- | ---: |',
    ...summary.transactions.map((item) => '| ' + item.date + ' | ' + markdownCell(item.description || '(missing description)') + ' | ' + markdownCell(item.category ?? 'Uncategorized') + ' | ' + formatCents(item.amountCents) + ' |'), '',
    '## Uncategorized transactions', '',
  ];
  if (summary.uncategorized.length === 0) lines.push('None.');
  else {
    lines.push('| Date | Description | Amount |', '| --- | --- | ---: |');
    for (const item of summary.uncategorized) lines.push('| ' + item.date + ' | ' + markdownCell(item.description || '(missing description)') + ' | ' + formatCents(item.amountCents) + ' |');
  }
  lines.push('', '## Duplicate transactions', '');
  if (summary.duplicateGroups.length === 0) lines.push('None.');
  else for (const [index, group] of summary.duplicateGroups.entries()) {
    lines.push('### Duplicate group ' + (index + 1) + ' (' + group.length + ' matching rows)', '', '| Date | Description | Amount |', '| --- | --- | ---: |');
    for (const item of group) lines.push('| ' + item.date + ' | ' + markdownCell(item.description || '(missing description)') + ' | ' + formatCents(item.amountCents) + ' |');
    lines.push('');
  }
  return lines.join('\n').trimEnd() + '\n';
}
