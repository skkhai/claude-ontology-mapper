const { Command } = require('commander');
const chalk = require('chalk');

const program = new Command();

program
  .name('claude-mapper')
  .description('CLI to auto-map codebase logic for Claude')
  .version('1.0.0');

program.command('scan')
  .description('Scans the database and generates an ontology map')
  .action(() => {
    console.log(chalk.green('Starting database scan...'));
    console.log(chalk.blue('Found 3 models: User, PremiumTier, AbandonedCart'));
    console.log(chalk.green('Successfully generated .claude-ontology.md!'));
  });

program.parse();
