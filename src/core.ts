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

const DATE_HEADERS = ['transaction date', 'txn date', 'tran date', 'posting date', 'date', 'value date', 'value dt'];
const DESCRIPTION_HEADERS = ['description', 'narration', 'narration particulars', 'particulars', 'transaction details', 'details', 'remarks'];
const AMOUNT_HEADERS = ['transaction amount', 'txn amount', 'amount'];
const DEBIT_HEADERS = ['debit amount', 'debit amt', 'withdrawal amount', 'withdrawal amt', 'dr amount', 'dr amt', 'debit', 'withdrawal', 'dr'];
const CREDIT_HEADERS = ['credit amount', 'credit amt', 'deposit amount', 'deposit amt', 'cr amount', 'cr amt', 'credit', 'deposit', 'cr'];
const AMOUNT_PATTERN = /^(?:[+-]?\d+(?:\.\d{1,2})?|[+-]?\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|[+-]?\d{1,2}(?:,\d{2})*,\d{3}(?:\.\d{1,2})?)$/;

function normalizeHeader(header: string): string {
  return header.trim().toLocaleLowerCase('en').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function findHeader(headers: string[], aliases: string[]): number {
  for (const alias of aliases) {
    const index = headers.indexOf(alias);
    if (index >= 0) return index;
  }
  return -1;
}

function parseDate(value: string, rowNumber: number): string {
  let match: RegExpExecArray | null;
  let year: number;
  let month: number;
  let day: number;
  if ((match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value))) {
    year = Number(match[1]); month = Number(match[2]); day = Number(match[3]);
  } else if ((match = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(value))) {
    day = Number(match[1]); month = Number(match[2]); year = Number(match[3]);
  } else if ((match = /^(\d{1,2})[ -]([A-Za-z]{3})[ -](\d{4})$/.exec(value))) {
    day = Number(match[1]);
    month = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf((match[2] ?? '').toLowerCase()) + 1;
    year = Number(match[3]);
  } else {
    throw new Error('Row ' + rowNumber + ': date must be YYYY-MM-DD, DD/MM/YYYY, DD-MM-YYYY, or DD-MMM-YYYY.');
  }
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  if (month < 1 || month > 12 || date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new Error('Row ' + rowNumber + ': date must be a real supported calendar date.');
  }
  return [String(year).padStart(4, '0'), String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');
}

function parseMoney(text: string, rowNumber: number, field: string): bigint {
  if (!AMOUNT_PATTERN.test(text)) throw new Error('Row ' + rowNumber + ': ' + field + ' must be numeric, optionally grouped, with at most two decimal places.');
  const normalized = text.replaceAll(',', '');
  const negative = normalized.startsWith('-');
  const unsigned = normalized.replace(/^[+-]/, '');
  const [rawWhole = '0', fraction = ''] = unsigned.split('.');
  const whole = rawWhole.replace(/^0+(?=\d)/, '');
  if (whole.length > 14) throw new Error('Row ' + rowNumber + ': amount is outside the supported range.');
  const absoluteCents = BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0') || '0');
  if (absoluteCents > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error('Row ' + rowNumber + ': amount is outside the supported range.');
  return negative ? -absoluteCents : absoluteCents;
}

export function parseStatement(csv: string): Omit<Transaction, 'category'>[] {
  let rows: string[][];
  try {
    rows = parse(csv, { bom: true, skip_empty_lines: true }) as string[][];
  } catch (error) {
    throw new Error('Invalid CSV: ' + (error instanceof Error ? error.message : String(error)), { cause: error });
  }
  if (rows.length === 0) throw new Error('CSV is empty; expected a header row.');
  const headers = (rows[0] ?? []).map(normalizeHeader);
  const groups = [
    { name: 'date', aliases: DATE_HEADERS },
    { name: 'description', aliases: DESCRIPTION_HEADERS },
    { name: 'amount', aliases: AMOUNT_HEADERS },
    { name: 'debit', aliases: DEBIT_HEADERS },
    { name: 'credit', aliases: CREDIT_HEADERS },
  ];
  for (const group of groups) {
    const duplicate = group.aliases.find((alias) => headers.filter((header) => header === alias).length > 1);
    if (duplicate) throw new Error('CSV must not contain duplicate ' + group.name + ' headers.');
  }
  for (const [name, aliases] of [['signed amount', AMOUNT_HEADERS], ['debit', DEBIT_HEADERS], ['credit', CREDIT_HEADERS]] as const) {
    if (aliases.filter((alias) => headers.includes(alias)).length > 1) {
      throw new Error('CSV contains multiple recognized ' + name + ' columns.');
    }
  }
  const dateIndex = findHeader(headers, DATE_HEADERS);
  const descriptionIndex = findHeader(headers, DESCRIPTION_HEADERS);
  const amountIndex = findHeader(headers, AMOUNT_HEADERS);
  const debitIndex = findHeader(headers, DEBIT_HEADERS);
  const creditIndex = findHeader(headers, CREDIT_HEADERS);
  if (dateIndex < 0 || descriptionIndex < 0) throw new Error('CSV must include a recognized date and description header, plus an amount or debit/credit columns.');
  if (amountIndex >= 0 && (debitIndex >= 0 || creditIndex >= 0)) throw new Error('CSV must use either a signed amount column or debit/credit columns, not both.');
  if (amountIndex < 0 && (debitIndex < 0 || creditIndex < 0)) throw new Error('CSV must include a recognized date and description header, plus an amount or debit/credit columns.');

  return rows.slice(1).map((row, i) => {
    const rowNumber = i + 2;
    const date = parseDate((row[dateIndex] ?? '').trim(), rowNumber);
    const description = (row[descriptionIndex] ?? '').trim();
    let amountCents: bigint;
    if (amountIndex >= 0) {
      amountCents = parseMoney((row[amountIndex] ?? '').trim(), rowNumber, 'amount');
    } else {
      const debitText = (row[debitIndex] ?? '').trim();
      const creditText = (row[creditIndex] ?? '').trim();
      if (!debitText && !creditText) throw new Error('Row ' + rowNumber + ': debit or credit amount must be present.');
      const debit = debitText ? parseMoney(debitText, rowNumber, 'debit amount') : 0n;
      const credit = creditText ? parseMoney(creditText, rowNumber, 'credit amount') : 0n;
      if (debit < 0n || credit < 0n) throw new Error('Row ' + rowNumber + ': split debit and credit amounts must be non-negative.');
      if (debit > 0n && credit > 0n) throw new Error('Row ' + rowNumber + ': cannot contain both non-zero debit and credit amounts.');
      amountCents = debit > 0n ? -debit : credit;
    }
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
    '## Review checklist', '',
    '| Review item | Count | Suggested next step |', '| --- | ---: | --- |',
    '| Uncategorized transactions | ' + summary.uncategorized.length + ' | ' + (summary.uncategorized.length > 0 ? 'Add or adjust a rule in rules.json, then rerun the report.' : 'None.') + ' |',
    '| Possible recurring debit candidates | ' + summary.recurringCandidates.length + ' | ' + (summary.recurringCandidates.length > 0 ? 'Check the merchant, amounts, and dates before treating a charge as a subscription.' : 'None.') + ' |',
    '| Duplicate groups | ' + summary.duplicateGroups.length + ' | ' + (summary.duplicateGroups.length > 0 ? 'Compare each group with the bank statement; all rows are retained.' : 'None.') + ' |', '',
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
