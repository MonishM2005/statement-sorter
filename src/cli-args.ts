export type CliOptions =
  | { kind: 'help' }
  | { kind: 'run'; input: string; rules: string; month?: string; output?: string };

export function usage(): string {
  return [
    'Usage: npm start -- <statement.csv> [--month YYYY-MM] [--rules rules.json] [--out report.md]',
    '',
    'Options:',
    '  --month YYYY-MM  Generate only the selected month.',
    '  --rules PATH     Read merchant rules from a JSON file (default: rules.json).',
    '  --out PATH       Write one report to this path (requires one month).',
    '  --help           Show this help.',
  ].join('\n');
}

export function parseArgs(args: string[]): CliOptions {
  if (args.length === 0 || args.includes('--help')) return { kind: 'help' };
  let input: string | undefined;
  let rules = 'rules.json';
  let month: string | undefined;
  let output: string | undefined;

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index] as string;
    if (arg === '--month' || arg === '--rules' || arg === '--out') {
      const value = args[index + 1];
      if (!value || value.startsWith('--')) throw new Error('Option ' + arg + ' requires a value.');
      if (arg === '--month') {
        if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) throw new Error('--month must be YYYY-MM.');
        month = value;
      } else if (arg === '--rules') {
        rules = value;
      } else {
        output = value;
      }
      index += 1;
      continue;
    }
    if (arg.startsWith('-')) throw new Error('Unknown option: ' + arg);
    if (input) throw new Error('Unexpected extra argument: ' + arg);
    input = arg;
  }

  if (!input) throw new Error('Missing statement CSV path.\n\n' + usage());
  return { kind: 'run', input, rules, ...(month ? { month } : {}), ...(output ? { output } : {}) };
}