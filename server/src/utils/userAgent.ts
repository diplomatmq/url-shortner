interface ParsedUserAgent {
  browser?: string;
  browserVersion?: string;
  os?: string;
  device?: string;
}

export function parseUserAgent(userAgent: string): ParsedUserAgent {
  const result: ParsedUserAgent = {};

  // Browser detection
  if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
    result.browser = 'Chrome';
    const match = userAgent.match(/Chrome\/([\d.]+)/);
    result.browserVersion = match ? match[1] : undefined;
  } else if (userAgent.includes('Firefox')) {
    result.browser = 'Firefox';
    const match = userAgent.match(/Firefox\/([\d.]+)/);
    result.browserVersion = match ? match[1] : undefined;
  } else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) {
    result.browser = 'Safari';
    const match = userAgent.match(/Version\/([\d.]+)/);
    result.browserVersion = match ? match[1] : undefined;
  } else if (userAgent.includes('Edg')) {
    result.browser = 'Edge';
    const match = userAgent.match(/Edg\/([\d.]+)/);
    result.browserVersion = match ? match[1] : undefined;
  } else if (userAgent.includes('Opera') || userAgent.includes('OPR')) {
    result.browser = 'Opera';
    const match = userAgent.match(/(?:Opera|OPR)\/([\d.]+)/);
    result.browserVersion = match ? match[1] : undefined;
  }

  // OS detection
  if (userAgent.includes('Windows NT 10')) {
    result.os = 'Windows 10/11';
  } else if (userAgent.includes('Windows NT 6.3')) {
    result.os = 'Windows 8.1';
  } else if (userAgent.includes('Windows NT 6.2')) {
    result.os = 'Windows 8';
  } else if (userAgent.includes('Windows NT 6.1')) {
    result.os = 'Windows 7';
  } else if (userAgent.includes('Windows NT')) {
    result.os = 'Windows';
  } else if (userAgent.includes('Mac OS X')) {
    result.os = 'macOS';
    const match = userAgent.match(/Mac OS X ([\d_]+)/);
    if (match) {
      result.os += ' ' + match[1].replace(/_/g, '.');
    }
  } else if (userAgent.includes('Linux')) {
    result.os = 'Linux';
    if (userAgent.includes('Ubuntu')) result.os = 'Ubuntu Linux';
    else if (userAgent.includes('Fedora')) result.os = 'Fedora Linux';
  } else if (userAgent.includes('Android')) {
    result.os = 'Android';
    const match = userAgent.match(/Android ([\d.]+)/);
    if (match) {
      result.os += ' ' + match[1];
    }
  } else if (userAgent.includes('iOS')) {
    const match = userAgent.match(/OS ([\d_]+)/);
    result.os = match ? 'iOS ' + match[1].replace(/_/g, '.') : 'iOS';
  }

  // Enhanced device detection
  result.device = detectDevice(userAgent);

  return result;
}

function detectDevice(ua: string): string {
  // iPhone models
  if (ua.includes('iPhone')) {
    if (ua.includes('iPhone15')) return 'iPhone 15';
    if (ua.includes('iPhone14')) return 'iPhone 14';
    if (ua.includes('iPhone13')) return 'iPhone 13';
    if (ua.includes('iPhone12')) return 'iPhone 12';
    if (ua.includes('iPhone11')) return 'iPhone 11';
    if (ua.includes('iPhone SE')) return 'iPhone SE';
    if (ua.includes('iPhone XS')) return 'iPhone XS';
    if (ua.includes('iPhone XR')) return 'iPhone XR';
    if (ua.includes('iPhone X')) return 'iPhone X';
    return 'iPhone';
  }

  // iPad models
  if (ua.includes('iPad')) {
    if (ua.includes('iPad Pro')) return 'iPad Pro';
    if (ua.includes('iPad Air')) return 'iPad Air';
    if (ua.includes('iPad Mini')) return 'iPad Mini';
    return 'iPad';
  }

  // Samsung devices
  if (ua.includes('SM-')) {
    const model = ua.match(/SM-([A-Z0-9]+)/);
    if (model) {
      const code = model[1];
      // Galaxy S series
      if (code.startsWith('S23')) return 'Samsung Galaxy S23';
      if (code.startsWith('S22')) return 'Samsung Galaxy S22';
      if (code.startsWith('S21')) return 'Samsung Galaxy S21';
      if (code.startsWith('S20')) return 'Samsung Galaxy S20';
      if (code.startsWith('S10')) return 'Samsung Galaxy S10';
      if (code.startsWith('S9')) return 'Samsung Galaxy S9';
      // Galaxy A series
      if (code.startsWith('A54')) return 'Samsung Galaxy A54';
      if (code.startsWith('A53')) return 'Samsung Galaxy A53';
      if (code.startsWith('A52')) return 'Samsung Galaxy A52';
      if (code.startsWith('A51')) return 'Samsung Galaxy A51';
      if (code.startsWith('A5')) return 'Samsung Galaxy A5x';
      if (code.startsWith('A7')) return 'Samsung Galaxy A7x';
      // Galaxy Note
      if (code.startsWith('N')) return 'Samsung Galaxy Note';
      return 'Samsung Galaxy ' + code;
    }
    return 'Samsung Device';
  }

  // Xiaomi devices
  if (ua.includes('Mi ') || ua.includes('Redmi')) {
    if (ua.includes('Mi 13')) return 'Xiaomi Mi 13';
    if (ua.includes('Mi 12')) return 'Xiaomi Mi 12';
    if (ua.includes('Mi 11')) return 'Xiaomi Mi 11';
    if (ua.includes('Redmi Note 12')) return 'Redmi Note 12';
    if (ua.includes('Redmi Note 11')) return 'Redmi Note 11';
    if (ua.includes('Redmi Note 10')) return 'Redmi Note 10';
    if (ua.includes('POCO')) return 'Xiaomi POCO';
    return ua.includes('Redmi') ? 'Redmi Phone' : 'Xiaomi Phone';
  }

  // Huawei devices
  if (ua.includes('HUAWEI') || ua.includes('HONOR')) {
    if (ua.includes('P50')) return 'Huawei P50';
    if (ua.includes('P40')) return 'Huawei P40';
    if (ua.includes('P30')) return 'Huawei P30';
    if (ua.includes('Mate 40')) return 'Huawei Mate 40';
    if (ua.includes('HONOR')) return 'Honor Phone';
    return 'Huawei Phone';
  }

  // Google Pixel
  if (ua.includes('Pixel')) {
    if (ua.includes('Pixel 8')) return 'Google Pixel 8';
    if (ua.includes('Pixel 7')) return 'Google Pixel 7';
    if (ua.includes('Pixel 6')) return 'Google Pixel 6';
    if (ua.includes('Pixel 5')) return 'Google Pixel 5';
    return 'Google Pixel';
  }

  // OnePlus
  if (ua.includes('OnePlus') || ua.includes('ONEPLUS')) {
    if (ua.includes('11')) return 'OnePlus 11';
    if (ua.includes('10')) return 'OnePlus 10';
    if (ua.includes('9')) return 'OnePlus 9';
    return 'OnePlus Phone';
  }

  // Desktop/Laptop detection
  if (ua.includes('Macintosh') || ua.includes('Mac OS')) {
    // Try to detect Mac model
    if (ua.includes('MacBookPro')) return 'MacBook Pro';
    if (ua.includes('MacBookAir')) return 'MacBook Air';
    if (ua.includes('MacBook')) return 'MacBook';
    if (ua.includes('iMac')) return 'iMac';
    if (ua.includes('Mac Pro')) return 'Mac Pro';
    if (ua.includes('Mac Mini')) return 'Mac Mini';
    return 'Mac Computer';
  }

  if (ua.includes('Windows NT')) {
    // Windows PC
    if (ua.includes('Win64') || ua.includes('x64')) return 'Windows PC (64-bit)';
    if (ua.includes('ARM')) return 'Windows PC (ARM)';
    return 'Windows PC';
  }

  if (ua.includes('Linux') && !ua.includes('Android')) {
    if (ua.includes('Ubuntu')) return 'Ubuntu PC';
    if (ua.includes('Fedora')) return 'Fedora PC';
    if (ua.includes('Debian')) return 'Debian PC';
    return 'Linux PC';
  }

  // ChromeOS
  if (ua.includes('CrOS')) {
    return 'Chromebook';
  }

  // Tablets (Android)
  if (ua.includes('Android') && (ua.includes('Tablet') || !ua.includes('Mobile'))) {
    if (ua.includes('SM-T')) return 'Samsung Tablet';
    return 'Android Tablet';
  }

  // Generic fallback
  if (ua.includes('Mobile')) return 'Mobile Device';
  if (ua.includes('Tablet')) return 'Tablet';
  
  return 'Desktop Computer';
}
