// Banner grabbing utility

class BannerGrabber {
  async grab(host, port) {
    console.log(`Grabbing banner from ${host}:${port}`);
    
    // Simulated banner grabbing
    const banners = [
      'OpenSSH_8.2p1 Ubuntu-4ubuntu0.5',
      'Apache/2.4.41 (Ubuntu)',
      'nginx/1.18.0',
      'MySQL 5.7.38'
    ];
    
    return banners[Math.floor(Math.random() * banners.length)];
  }
}

module.exports = BannerGrabber;
