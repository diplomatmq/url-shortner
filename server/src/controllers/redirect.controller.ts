import { Request, Response } from 'express';
import { UrlService } from '../services/url.service';
import { ClickService } from '../services/click.service';
import { parseUserAgent } from '../utils/userAgent';

const urlService = new UrlService();
const clickService = new ClickService();

export const redirect = async (req: Request, res: Response) => {
  try {
    const { shortCode } = req.params;

    const url = await urlService.getByShortCode(shortCode);

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || 
                req.socket.remoteAddress || 
                'unknown';

    const userAgent = req.headers['user-agent'] || '';
    const { browser, browserVersion, os, device } = parseUserAgent(userAgent);

    clickService.recordClick({
      urlId: url.id,
      ip,
      browser,
      browserVersion,
      os,
      device,
      userAgent,
    }).catch((error) => {
      console.error('Failed to record click:', error);
    });

    res.redirect(url.originalUrl);
  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
