#!/usr/bin/env node

console.log('NetRecon v0.3.0');
console.log('Network Reconnaissance Tool');
console.log('==========================\n');

const portScanner = require('./lib/scanner');
const SSHClient = require('./lib/ssh-client');
const BannerGrabber = require('./lib/banner-grabber');

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: netrecon <target> [options]');
    process.exit(1);
  }
  
  const target = args[0];
  console.log(`Scanning target: ${target}`);
  
  // Initialize modules
  const scanner = new portScanner(target);
  const sshClient = new SSHClient();
  const grabber = new BannerGrabber();
  
  console.log('Modules loaded successfully');
}

main().catch(console.error);
