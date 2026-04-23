// Scan results reporter

class Reporter {
  constructor() {
    this.results = [];
  }

  addResult(result) {
    this.results.push({
      timestamp: new Date().toISOString(),
      ...result
    });
  }

  generateReport(format = 'text') {
    if (format === 'json') {
      return JSON.stringify(this.results, null, 2);
    }
    
    let report = '\n=== Scan Report ===\n\n';
    this.results.forEach((result, idx) => {
      report += `[${idx + 1}] ${result.timestamp}\n`;
      report += `    ${JSON.stringify(result)}\n\n`;
    });
    
    return report;
  }

  clear() {
    this.results = [];
  }
}

module.exports = Reporter;
