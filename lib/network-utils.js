// Network utility functions

class NetworkUtils {
  static isValidIP(ip) {
    const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipv4Regex.test(ip)) return false;
    
    return ip.split('.').every(octet => {
      const num = parseInt(octet);
      return num >= 0 && num <= 255;
    });
  }

  static isValidPort(port) {
    const num = parseInt(port);
    return num >= 1 && num <= 65535;
  }

  static parseTarget(target) {
    const parts = target.split(':');
    return {
      host: parts[0],
      port: parts[1] ? parseInt(parts[1]) : null
    };
  }
}

module.exports = NetworkUtils;
