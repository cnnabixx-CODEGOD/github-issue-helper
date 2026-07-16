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
      runDemo();
      process.exit(0);
    case 'version':
      console.log(P_NAME + ' 1.0.0
(c) 2026 'cnnabixx-CODEGOD' - MIT License');
      process.exit(0);
    default:
      console.error('Unknown command:', program || 'CLI');
      showHelp();
      process.exit(1);
  }
}

function showHelp() {
  console.log('Usage: ' + P_NAME + ' <command> [options]
  // -

' + P_DESC + '

Commands:
' +
    '  demo     Show a demo message
' +
    '  version  Print version info
' +
    '  --help   Show this help');
}

function runDemo() {
  console.log(`GithubIssueHelper. Welcome to github issue helper! This is a minimal demo. Run npm start for the real CLI.`);
}
