'use strict';
const chalk = require('chalk');

function printBanner() {
  console.log('');
  console.log(chalk.bold.cyan('  ███████╗████████╗ █████╗  ██████╗██╗  ██╗███████╗██╗  ██╗ ██████╗ ████████╗'));
  console.log(chalk.bold.cyan('  ██╔════╝╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝██╔════╝██║  ██║██╔═══██╗╚══██╔══╝'));
  console.log(chalk.bold.cyan('  ███████╗   ██║   ███████║██║     █████╔╝ ███████╗███████║██║   ██║   ██║   '));
  console.log(chalk.bold.cyan('  ╚════██║   ██║   ██╔══██║██║     ██╔═██╗ ╚════██║██╔══██║██║   ██║   ██║   '));
  console.log(chalk.bold.cyan('  ███████║   ██║   ██║  ██║╚██████╗██║  ██╗███████║██║  ██║╚██████╔╝   ██║   '));
  console.log(chalk.bold.cyan('  ╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝    ╚═╝   '));
  console.log('');
  console.log(chalk.gray('  Auto-detect your stack. Generate beautiful READMEs instantly.'));
  console.log('');
}

function printStack(stack) {
  const { name, type, languages, frameworks, databases, tools, hasReadme } = stack;

  console.log(chalk.bold(`\n🔍 Scanning: ${chalk.cyan(name)}`));
  console.log(chalk.gray('─'.repeat(50)));

  console.log(`  ${chalk.bold('Project Type:')}  ${chalk.yellow(type)}`);

  if (languages.length) {
    console.log(`  ${chalk.bold('Languages:')}     ${languages.map(l => chalk.blue(l)).join(', ')}`);
  }

  if (frameworks.length) {
    const fStr = frameworks.map(f => chalk.magenta(`${f.icon} ${f.name}`)).join(', ');
    console.log(`  ${chalk.bold('Frameworks:')}    ${fStr}`);
  } else {
    console.log(`  ${chalk.bold('Frameworks:')}    ${chalk.gray('none detected')}`);
  }

  if (databases.length) {
    console.log(`  ${chalk.bold('Databases:')}     ${databases.map(d => chalk.green(d)).join(', ')}`);
  }

  if (tools.length) {
    console.log(`  ${chalk.bold('Tools:')}         ${tools.map(t => chalk.gray(t)).join(', ')}`);
  }

  console.log('');

  if (hasReadme) {
    console.log(chalk.yellow('  ⚠️  README.md already exists — it will be overwritten.'));
  }
}

function printSuccess(outputPath) {
  console.log(chalk.green.bold('  ✅ README.md generated successfully!'));
  console.log(chalk.gray(`  📄 Saved to: ${outputPath}`));
  console.log('');
  console.log(chalk.cyan('  Next steps:'));
  console.log(chalk.gray('  1. Open README.md and fill in the details'));
  console.log(chalk.gray('  2. Add screenshots or a demo GIF'));
  console.log(chalk.gray('  3. Commit and push to GitHub'));
  console.log('');
  console.log(chalk.bold.gray('  Made with ❤️  by stackshot → https://github.com/Ketan4444/stackshot'));
  console.log('');
}

function printError(msg) {
  console.log('');
  console.log(chalk.red.bold(`  ❌ Error: ${msg}`));
  console.log('');
}

function printDryRun(readme) {
  console.log(chalk.bold.cyan('\n  📋 Generated README Preview:\n'));
  console.log(chalk.gray('─'.repeat(60)));
  // show first 40 lines
  const lines = readme.split('\n').slice(0, 40);
  lines.forEach(l => console.log(chalk.white('  ' + l)));
  console.log(chalk.gray('  ... (truncated for preview)'));
  console.log(chalk.gray('─'.repeat(60)));
  console.log('');
}

module.exports = { printBanner, printStack, printSuccess, printError, printDryRun };
