import { prisma } from '../utils/prisma';
import { GeoLocationService } from './geolocation.service';

interface ClickData {
  urlId: string;
  ip: string;
  browser?: string;
  browserVersion?: string;
  os?: string;
  device?: string;
  userAgent: string;
}

export class ClickService {
  private geoService = new GeoLocationService();

  async recordClick(data: ClickData) {
    const geoData = await this.geoService.getLocation(data.ip);

    return await prisma.click.create({
      data: {
        urlId: data.urlId,
        ip: data.ip,
        country: geoData?.country,
        city: geoData?.city,
        region: geoData?.region,
        browser: data.browser,
        browserVersion: data.browserVersion,
        os: data.os,
        device: data.device,
      },
    });
  }
}
