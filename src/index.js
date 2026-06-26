'use strict';
const { program } = require('commander');
const path = require('path');
const fs = require('fs');
const { detect } = require('./detector');
const { generate } = require('./generator');
const { printBanner, printStack, printSuccess, printError, printDryRun } = require('./printer');
const pkg = require('../package.json');

program
  .name('stackshot')
  .description('Auto-detect your project stack and generate a beautiful README')
  .version(pkg.version);

program
  .command('scan [dir]')
  .description('Scan a project directory and generate README.md')
  .option('-d, --dry-run', 'Preview the README without writing to disk')
  .option('-o, --output <file>', 'Output file path', 'README.md')
  .option('--no-banner', 'Skip the ASCII banner')
  .action((dir = '.', options) => {
    if (options.banner !== false) printBanner();

    const targetDir = path.resolve(dir);

    if (!fs.existsSync(targetDir)) {
      printError(`Directory not found: ${targetDir}`);
      process.exit(1);
    }

    try {
      const stack = detect(targetDir);
      printStack(stack);

      const readme = generate(stack);

      if (options.dryRun) {
        printDryRun(readme);
      } else {
        const outputPath = path.resolve(targetDir, options.output);
        fs.writeFileSync(outputPath, readme, 'utf8');
        printSuccess(outputPath);
      }
    } catch (err) {
      printError(err.message);
      process.exit(1);
    }
  });

program
  .command('detect [dir]')
  .description('Only detect the stack without generating README')
  .option('--no-banner', 'Skip the ASCII banner')
  .action((dir = '.', options) => {
    if (options.banner !== false) printBanner();

    const targetDir = path.resolve(dir);
    if (!fs.existsSync(targetDir)) {
      printError(`Directory not found: ${targetDir}`);
      process.exit(1);
    }

    try {
      const stack = detect(targetDir);
      printStack(stack);
    } catch (err) {
      printError(err.message);
      process.exit(1);
    }
  });

// default: treat first arg as dir for "stackshot ." shorthand
program
  .argument('[dir]', 'Project directory to scan', '.')
  .option('-d, --dry-run', 'Preview the README without writing to disk')
  .option('-o, --output <file>', 'Output file path', 'README.md')
  .option('--no-banner', 'Skip the ASCII banner')
  .action((dir, options) => {
    // only run if no subcommand was matched
    if (process.argv[2] && !['scan','detect','-h','--help','-V','--version'].includes(process.argv[2])) {
      if (options.banner !== false) printBanner();

      const targetDir = path.resolve(dir);
      if (!fs.existsSync(targetDir)) {
        printError(`Directory not found: ${targetDir}`);
        process.exit(1);
      }

      try {
        const stack = detect(targetDir);
        printStack(stack);
        const readme = generate(stack);
        if (options.dryRun) {
          printDryRun(readme);
        } else {
          const outputPath = path.resolve(targetDir, options.output);
          fs.writeFileSync(outputPath, readme, 'utf8');
          printSuccess(outputPath);
        }
      } catch (err) {
        printError(err.message);
        process.exit(1);
      }
    } else if (!process.argv[2]) {
      // ran with no args — scan current dir
      if (options.banner !== false) printBanner();
      try {
        const stack = detect('.');
        printStack(stack);
        const readme = generate(stack);
        if (options.dryRun) {
          printDryRun(readme);
        } else {
          const outputPath = path.resolve('.', options.output);
          fs.writeFileSync(outputPath, readme, 'utf8');
          printSuccess(outputPath);
        }
      } catch (err) {
        printError(err.message);
        process.exit(1);
      }
    }
  });

program.parse(process.argv);
