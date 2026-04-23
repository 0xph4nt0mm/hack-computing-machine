#!/usr/bin/env node

console.log('NetRecon v0.1.0');
console.log('Network Reconnaissance Tool');
console.log('==========================\n');

const portScanner = require('./lib/scanner');

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: netrecon <target> [options]');
    process.exit(1);
  }
  
  const target = args[0];
  console.log(`Scanning target: ${target}`);
}

main().catch(console.error);
