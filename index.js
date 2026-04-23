#!/usr/bin/env node

console.log('NetRecon v0.3.0');
console.log('Network Reconnaissance Tool');
console.log('==========================\n');

const portScanner = require('./lib/scanner');
const SSHClient = require('./lib/ssh-client');
const BannerGrabber = require('./lib/banner-grabber');
const Logger = require('./lib/logger');
const ConfigLoader = require('./lib/config-loader');

const logger = new Logger('info');
const config = new ConfigLoader();

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: netrecon <target> [options]');
    console.log('Options:');
    console.log('  --verbose    Enable verbose logging');
    console.log('  --config     Specify config file');
    process.exit(1);
  }
  
  const target = args[0];
  logger.info(`Scanning target: ${target}`);
  
  // Load configuration if exists
  config.loadFromFile('.dev.vars');
  
  // Initialize modules
  const scanner = new portScanner(target);
  const sshClient = new SSHClient();
  const grabber = new BannerGrabber();
  
  logger.info('Modules loaded successfully');
}

main().catch(error => {
  console.error('Fatal error:', error.message);
  process.exit(1);
});
