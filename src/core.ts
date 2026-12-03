import { parse } from 'csv-parse/sync';

export interface Rule { keyword: string; category: string; recurringKey?: string }
export interface Transaction { date: string; description: string; amountCents: bigint; category: string | null; recurringKey?: string }
export interface RecurringCandidate { description: string; category: string | null; charges: Transaction[] }
export interface Summary {
  month: string;
  transactions: Transaction[];
  categoryTotals: { category: string; count: number; debitCents: bigint; creditCents: bigint; netCents: bigint }[];
  totalDebitCents: bigint;
  totalCreditCents: bigint;
  totalCents: bigint;
  uncategorized: Transaction[];
  duplicateGroups: Transaction[][];
  recurringCandidates: RecurringCandidate[];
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
    if (value.recurringKey !== undefined && (typeof value.recurringKey !== 'string' || !value.recurringKey.trim())) {
      throw new Error('Rule ' + (i + 1) + ' recurringKey must be a non-empty string when provided.');
    }
    return { keyword: value.keyword.trim(), category: value.category.trim(), ...(typeof value.recurringKey === 'string' ? { recurringKey: value.recurringKey.trim() } : {}) };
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
    return { ...row, category: rule?.category ?? null, ...(rule?.recurringKey ? { recurringKey: rule.recurringKey } : {}) };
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
    recurringCandidates: findRecurringCandidates(transactions, month),
  };
}

function findRecurringCandidates(transactions: Transaction[], month: string): RecurringCandidate[] {
  const byDescription = new Map<string, Transaction[]>();
  const seenCharges = new Set<string>();
  for (const item of transactions) {
    if (item.amountCents >= 0n || item.date.slice(0, 7) > month || !item.description.trim()) continue;
    const groupingLabel = item.recurringKey ?? item.description;
    const normalized = groupingLabel.trim().replace(/\s+/g, ' ').toLocaleUpperCase('en');
    const identity = [normalized, item.date, item.amountCents.toString()].join('|');
    if (seenCharges.has(identity)) continue;
    seenCharges.add(identity);
    byDescription.set(normalized, [...(byDescription.get(normalized) ?? []), item]);
  }

  const candidates = new Map<string, RecurringCandidate>();
  for (const [normalized, entries] of byDescription) {
    const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
    for (let index = 2; index < sorted.length; index += 1) {
      const charges = sorted.slice(index - 2, index + 1);
      const latest = charges[2];
      if (!latest || latest.date.slice(0, 7) !== month) continue;
      const gaps = [
        (Date.parse(charges[1]!.date + 'T00:00:00Z') - Date.parse(charges[0]!.date + 'T00:00:00Z')) / 86_400_000,
        (Date.parse(charges[2]!.date + 'T00:00:00Z') - Date.parse(charges[1]!.date + 'T00:00:00Z')) / 86_400_000,
      ];
      if (gaps.some((days) => days < 25 || days > 35)) continue;
      const amounts = charges.map((item) => -item.amountCents).sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
      const median = amounts[1];
      if (median === undefined || amounts[2]! - amounts[0]! > median / 10n) continue;
      candidates.set(normalized, { description: (latest.recurringKey ?? latest.description).trim(), category: latest.category, charges });
    }
  }
  return [...candidates.values()].sort((a, b) => a.description.localeCompare(b.description));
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
    '## Possible recurring monthly debits', '',
    'Candidates require three debits with the same normalized description, 25 to 35 days apart, and amounts within 10% of the median. Review manually; this is a pattern flag, not a confirmed subscription or tax classification.', '',
  ];
  if (summary.recurringCandidates.length === 0) lines.push('No candidates found. Detection needs at least three months of matching statement history.');
  else {
    lines.push('| Description | Category | Last three charges |', '| --- | --- | --- |');
    for (const candidate of summary.recurringCandidates) {
      const charges = candidate.charges.map((item) => item.date + ': ' + formatCents(item.amountCents)).join('; ');
      lines.push('| ' + markdownCell(candidate.description) + ' | ' + markdownCell(candidate.category ?? 'Uncategorized') + ' | ' + charges + ' |');
    }
  }
  lines.push('', '## Uncategorized transactions', '');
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
