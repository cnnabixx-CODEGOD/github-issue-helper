import { runCli } from './cli.js';

const P_NAME = 'github-issue-helper';
const P_SHORT = 'github issue helper';
const P_DESC = 'Maintainer copilot for issue triage, duplicate detection, label suggestions, reply drafts and weekly digests';

export async function runCli(args) {
  const program = args[0];
  switch (program) {
    case '--help':
    case '-h':
    case undefined:
      showHelp();
      process.exit(0);
    case 'demo':
