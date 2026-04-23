// Configuration loader

const fs = require('fs');
const path = require('path');

class ConfigLoader {
  constructor() {
    this.config = {};
  }

  loadFromFile(filepath) {
    try {
      const content = fs.readFileSync(filepath, 'utf8');
      const lines = content.split('\n');
      
      lines.forEach(line => {
        line = line.trim();
        if (line && !line.startsWith('#')) {
          const [key, ...valueParts] = line.split('=');
          if (key && valueParts.length > 0) {
            this.config[key.trim()] = valueParts.join('=').trim();
          }
        }
      });
      
      return this.config;
    } catch (error) {
      console.error(`Failed to load config from ${filepath}`);
      return {};
    }
  }

  get(key, defaultValue = null) {
    return this.config[key] || process.env[key] || defaultValue;
  }
}

module.exports = ConfigLoader;
