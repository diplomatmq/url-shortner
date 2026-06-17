import UAParser from 'ua-parser-js';

interface ParsedUserAgent {
  browser?: string;
  browserVersion?: string;
  os?: string;
  device?: string;
}

export function parseUserAgent(userAgent: string): ParsedUserAgent {
  const parser = new UAParser(userAgent);
  const result = parser.getResult();

  return {
    browser: result.browser.name,
    browserVersion: result.browser.version,
    os: result.os.name && result.os.version 
      ? `${result.os.name} ${result.os.version}`
      : result.os.name,
    device: getDeviceType(result),
  };
}

function getDeviceType(result: UAParser.IResult): string {
  const { device, os } = result;

  // Mobile devices
  if (device.type === 'mobile') {
    if (device.vendor && device.model) {
      return `${device.vendor} ${device.model}`;
    }
    if (os.name === 'iOS') {
      return device.model || 'iPhone';
    }
    if (os.name === 'Android') {
      return device.model || 'Android Phone';
    }
    return 'Mobile Device';
  }

  // Tablets
  if (device.type === 'tablet') {
    if (device.vendor && device.model) {
      return `${device.vendor} ${device.model}`;
    }
    if (os.name === 'iOS') {
      return 'iPad';
    }
    return 'Tablet';
  }

  // Desktop/Laptop
  if (os.name === 'Mac OS') {
    return 'Mac Computer';
  }
  if (os.name === 'Windows') {
    return 'Windows PC';
  }
  if (os.name === 'Linux') {
    return 'Linux PC';
  }
  if (os.name === 'Chrome OS') {
    return 'Chromebook';
  }

  return 'Desktop Computer';
}
