import { describe, expect, it } from 'vitest';
import { parseArgs } from '../src/cli-args.js';

describe('CLI arguments', () => {
  it('shows help with no arguments', () => {
    expect(parseArgs([])).toEqual({ kind: 'help' });
  });

  it('accepts flags before and after the input', () => {
    expect(parseArgs(['--month', '2026-11', 'statement.csv', '--rules', 'custom.json', '--out', 'report.md'])).toEqual({
      kind: 'run',
      input: 'statement.csv',
      rules: 'custom.json',
      month: '2026-11',
      output: 'report.md',
    });
  });

  it('rejects unknown options and extra positional arguments', () => {
    expect(() => parseArgs(['statement.csv', '--moth', '2026-11'])).toThrow('Unknown option: --moth');
    expect(() => parseArgs(['statement.csv', 'second.csv'])).toThrow('Unexpected extra argument');
  });

  it('rejects missing option values and malformed months', () => {
    expect(() => parseArgs(['statement.csv', '--rules'])).toThrow('requires a value');
    expect(() => parseArgs(['statement.csv', '--month', '2026-13'])).toThrow('YYYY-MM');
  });

  it('requires an input CSV when other options are provided', () => {
    expect(() => parseArgs(['--month', '2026-11'])).toThrow('Missing statement CSV path');
  });
});