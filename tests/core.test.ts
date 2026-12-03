import { describe, expect, it } from 'vitest';
import { categorize, parseStatement, renderMarkdown, summarize, validateRules } from '../src/core.js';

describe('statement sorter', () => {
  it('parses quoted commas, signed amounts, and blank descriptions', () => {
    expect(parseStatement('date,description,amount\n2026-11-01,"Cafe, North",-12.50\n2026-11-02,,5')).toEqual([
      { date: '2026-11-01', description: 'Cafe, North', amount: -12.5 },
      { date: '2026-11-02', description: '', amount: 5 },
    ]);
  });
  it('rejects invalid dates and amounts', () => {
    expect(() => parseStatement('date,description,amount\n2026-02-30,SHOP,-1')).toThrow('real YYYY-MM-DD');
    expect(() => parseStatement('date,description,amount\n2026-11-01,SHOP,1.234')).toThrow('at most two');
  });
  it('uses first case-insensitive rule match', () => {
    const rows = parseStatement('date,description,amount\n2026-11-01,upi/swiggy,-10');
    expect(categorize(rows, validateRules([{ keyword: 'SWIGGY', category: 'Food' }, { keyword: 'UPI', category: 'Other' }]))[0]?.category).toBe('Food');
  });
  it('keeps signed totals and reports duplicates and missing descriptions', () => {
    const rows = categorize(parseStatement('date,description,amount\n2026-11-01,SWIGGY,-10\n2026-11-01,SWIGGY,-10\n2026-11-02,,3'), [{ keyword: 'SWIGGY', category: 'Food' }]);
    const summary = summarize(rows, '2026-11');
    expect(summary.total).toBe(-17);
    expect(summary.duplicateGroups[0]).toHaveLength(2);
    expect(renderMarkdown(summary)).toContain('(missing description)');
  });
});
