import { describe, expect, it } from 'vitest';
import { categorize, parseRulesJson, parseStatement, renderMarkdown, summarize, validateRules } from '../src/core.js';

describe('statement sorter', () => {
  it('parses quoted commas, signed amounts, and blank descriptions', () => {
    expect(parseStatement('date,description,amount\n2026-11-01,"Cafe, North",-12.50\n2026-11-02,,5')).toEqual([
      { date: '2026-11-01', description: 'Cafe, North', amountCents: -1250n },
      { date: '2026-11-02', description: '', amountCents: 500n },
    ]);
  });

  it('rejects missing headers, invalid dates, and invalid amounts', () => {
    expect(() => parseStatement('date,amount\n2026-11-01,-1')).toThrow('recognized date and description header');
    expect(() => parseStatement('date,description,amount,amount\n2026-11-01,SHOP,-1,-2')).toThrow('duplicate amount headers');
    expect(() => parseStatement('Transaction Date,Transaction Date,Narration,Amount\n01/11/2026,01/11/2026,SHOP,-1')).toThrow('duplicate date headers');
    expect(() => parseStatement('date,description,amount\n2026-02-30,SHOP,-1')).toThrow('real supported calendar date');
    expect(() => parseStatement('date,description,amount\n2026-11-01,SHOP,1.234')).toThrow('at most two');
    expect(() => parseStatement('date,description,amount\n2026-11-01,SHOP,' + '9'.repeat(400))).toThrow('supported range');
  });

  it('parses common bank headers, DD/MM dates, and separate debit/credit columns', () => {
    expect(parseStatement([
      'Transaction Date,Narration,Withdrawal Amt. (INR),Deposit Amt. (INR),Balance (INR)',
      '01/11/2026,UPI/FOOD/REF-100,425.50,,12000.00',
      '02-11-2026,MONTHLY SALARY,,65000.00,77000.00',
      '15-Nov-2026,STREAMING/AUTOPAY/REF-200,649.00,0.00,76351.00',
    ].join('\n'))).toEqual([
      { date: '2026-11-01', description: 'UPI/FOOD/REF-100', amountCents: -42550n },
      { date: '2026-11-02', description: 'MONTHLY SALARY', amountCents: 6500000n },
      { date: '2026-11-15', description: 'STREAMING/AUTOPAY/REF-200', amountCents: -64900n },
    ]);
  });

  it('rejects ambiguous or incomplete bank amount columns', () => {
    expect(() => parseStatement('Transaction Date,Narration,Amount,Transaction Amount\n01/11/2026,SHOP,5,5')).toThrow('multiple recognized signed amount columns');
    expect(() => parseStatement('Transaction Date,Narration,Debit,Withdrawal,Deposit,Credit\n01/11/2026,SHOP,5,, ,')).toThrow('multiple recognized debit columns');
    expect(() => parseStatement('Transaction Date,Narration,Amount,Withdrawal Amt. (INR),Deposit Amt. (INR)\n01/11/2026,SHOP,5,5,')).toThrow('either a signed amount column or debit/credit columns');
    expect(() => parseStatement('Transaction Date,Narration,Withdrawal Amt. (INR),Deposit Amt. (INR)\n01/11/2026,SHOP,5,5')).toThrow('both non-zero debit and credit');
    expect(() => parseStatement('Transaction Date,Narration,Withdrawal Amt. (INR),Deposit Amt. (INR)\n01/11/2026,SHOP,,')).toThrow('debit or credit amount must be present');
  });

  it('parses BOM-prefixed rules JSON and rejects malformed JSON', () => {
    expect(parseRulesJson(String.fromCharCode(0xfeff) + '[{"keyword":"UPI","category":"Food"}]')).toEqual([
      { keyword: 'UPI', category: 'Food' },
    ]);
    expect(() => parseRulesJson('{bad')).toThrow('invalid JSON');
  });
  it('accepts valid Western and Indian comma-grouped amounts', () => {
    expect(parseStatement('date,description,amount\n2026-11-01,SHOP,"-1,234.50"\n2026-11-02,SHOP,"1,23,456.78"')).toEqual([
      { date: '2026-11-01', description: 'SHOP', amountCents: -123450n },
      { date: '2026-11-02', description: 'SHOP', amountCents: 12345678n },
    ]);
    expect(() => parseStatement('date,description,amount\n2026-11-01,SHOP,"12,34"')).toThrow('optionally grouped');
  });
  it('uses the first case-insensitive rule match and validates rules', () => {
    const rows = parseStatement('date,description,amount\n2026-11-01,upi/swiggy,-10');
    const rules = validateRules([{ keyword: 'SWIGGY', category: 'Food' }, { keyword: 'UPI', category: 'Other' }]);
    expect(categorize(rows, rules)[0]?.category).toBe('Food');
    expect(() => validateRules([{ keyword: '', category: 'Food' }])).toThrow('non-empty keyword and category');
    expect(() => validateRules([{ keyword: 'NETFLIX', category: 'Subscriptions', recurringKey: '  ' }])).toThrow('recurringKey must be a non-empty string');
  });

  it('keeps signed totals, filters the month, and reports exact duplicates', () => {
    const rows = categorize(parseStatement([
      'date,description,amount',
      '2026-11-01,SWIGGY,-10',
      '2026-11-01,swiggy,-10',
      '2026-11-02,,-3',
      '2026-11-03,SWIGGY REFUND,5',
      '2026-12-01,SALARY,100',
    ].join('\n')), [{ keyword: 'SWIGGY', category: 'Food' }]);
    const summary = summarize(rows, '2026-11');
    expect(summary.totalCents).toBe(-1800n);
    expect(summary.totalDebitCents).toBe(2300n);
    expect(summary.totalCreditCents).toBe(500n);
    expect(summary.categoryTotals.find((item) => item.category === 'Food')).toMatchObject({ count: 3, debitCents: 2000n, creditCents: 500n, netCents: -1500n });
    expect(summary.transactions).toHaveLength(4);
    expect(summary.duplicateGroups[0]).toHaveLength(2);
    expect(summary.uncategorized).toHaveLength(1);
  });

  it('flags only a conservative recurring debit pattern after three monthly charges', () => {
    const rows = categorize(parseStatement([
      'date,description,amount',
      '2026-09-15,Netflix subscription,-649.00',
      '2026-10-15,  NETFLIX   SUBSCRIPTION  ,-649.00',
      '2026-11-15,Netflix subscription,-649.00',
      '2026-11-20,one-time purchase,-1200',
    ].join('\n')), [{ keyword: 'NETFLIX', category: 'Subscriptions' }]);
    const summary = summarize(rows, '2026-11');
    expect(summary.recurringCandidates).toHaveLength(1);
    expect(summary.recurringCandidates[0]?.charges).toHaveLength(3);
    expect(renderMarkdown(summary)).toContain('Possible recurring monthly debits');
    expect(renderMarkdown(summary)).toContain('2026-09-15: -649.00; 2026-10-15: -649.00; 2026-11-15: -649.00');
    expect(summarize(rows, '2026-10').recurringCandidates).toHaveLength(0);
  });

  it('uses an explicit recurring alias when statement reference IDs change', () => {
    const csv = [
      'date,description,amount',
      '2026-09-15,STREAMING/AUTOPAY/REF-101,-649.00',
      '2026-10-15,STREAMING/AUTOPAY/REF-204,-649.00',
      '2026-11-15,STREAMING/AUTOPAY/REF-309,-649.00',
    ].join('\n');
    const aliasRules = parseRulesJson('[{"keyword":"STREAMING","category":"Subscriptions","recurringKey":"Streaming service"}]');
    const categorized = categorize(parseStatement(csv), aliasRules);
    const summary = summarize(categorized, '2026-11');
    expect(summary.recurringCandidates).toMatchObject([{ description: 'Streaming service', category: 'Subscriptions' }]);
    expect(renderMarkdown(summary)).toContain('| Streaming service | Subscriptions |');
    const withoutAlias = categorize(parseStatement(csv), [{ keyword: 'STREAMING', category: 'Subscriptions' }]);
    expect(summarize(withoutAlias, '2026-11').recurringCandidates).toHaveLength(0);
  });

  it('does not label variable amounts or credits as recurring debits', () => {
    const rows = categorize(parseStatement([
      'date,description,amount',
      '2026-09-15,UTILITY BILL,-1000',
      '2026-10-15,UTILITY BILL,-1400',
      '2026-11-15,UTILITY BILL,-1100',
      '2026-09-15,SALARY,100000',
      '2026-10-15,SALARY,100000',
      '2026-11-15,SALARY,100000',
    ].join('\n')), []);
    expect(summarize(rows, '2026-11').recurringCandidates).toHaveLength(0);
  });

  it('aggregates large amounts exactly without floating point rounding', () => {
    const rows = categorize(parseStatement([
      'date,description,amount',
      '2026-11-01,INCOME,50000000000000.01',
      '2026-11-02,INCOME,50000000000000.02',
    ].join('\n')), [{ keyword: 'INCOME', category: 'Income' }]);
    const summary = summarize(rows, '2026-11');
    expect(summary.totalCreditCents).toBe(10000000000000003n);
    expect(renderMarkdown(summary)).toContain('| **All categories** | **2** | **0.00** | **10,00,00,00,00,00,000.03** | **10,00,00,00,00,00,000.03** |');
  });

  it('escapes table delimiters and labels blank descriptions in Markdown', () => {
    const rows = categorize(parseStatement('date,description,amount\n2026-11-01,"Cafe | North",-2\n2026-11-01,"Cafe | North",-2\n2026-11-02,,-3'), [{ keyword: 'Cafe', category: 'Meals' }]);
    const report = renderMarkdown(summarize(rows, '2026-11'));
    expect(report).toContain('Cafe \\| North');
    expect(report).toContain('not tax classifications or tax advice');
    expect(report).toContain('| Meals | 2 | 4.00 | 0.00 | -4.00 |');
    expect(report).toContain('| **All categories** | **3** | **7.00** | **0.00** | **-7.00** |');
    expect(report).toContain('| 2026-11-01 | Cafe \\| North | Meals | -2.00 |');
    expect(report).toContain('| 2026-11-02 | (missing description) | Uncategorized | -3.00 |');
    expect(report).toContain('(missing description)');
    expect(report).toContain('2 matching rows');
    expect(report).toContain('| Uncategorized transactions | 1 | Add or adjust a rule in rules.json, then rerun the report. |');
    expect(report).toContain('| Possible recurring debit candidates | 0 | None. |');
    expect(report).toContain('| Duplicate groups | 1 | Compare each group with the bank statement; all rows are retained. |');
  });

  it('renders a valid empty-month report', () => {
    const report = renderMarkdown(summarize([], '2026-11'));
    expect(report).toContain('Transactions: **0**');
    expect(report).toContain('| Uncategorized transactions | 0 | None. |');
    expect(report).toContain('| Possible recurring debit candidates | 0 | None. |');
    expect(report).toContain('| Duplicate groups | 0 | None. |');
    expect(report).toContain('| **All categories** | **0** | **0.00** | **0.00** | **0.00** |');
  });
});
