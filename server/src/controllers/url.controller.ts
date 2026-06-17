import { Request, Response } from 'express';
import { UrlService } from '../services/url.service';
import { isValidUrl } from '../utils/validation';

const urlService = new UrlService();

export const shortenUrl = async (req: Request, res: Response) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    if (!isValidUrl(url)) {
      return res.status(400).json({ error: 'Invalid URL format. Only HTTP(S) URLs are allowed.' });
    }

    const result = await urlService.createShortUrl(url);
    res.json(result);
  } catch (error) {
    console.error('Error shortening URL:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getStats = async (req: Request, res: Response) => {
  try {
    const { statsCode } = req.params;
    const limit = Math.min(parseInt(req.query.limit as string) || 100, 100);
    const offset = parseInt(req.query.offset as string) || 0;

    if (limit < 1 || offset < 0) {
      return res.status(400).json({ error: 'Invalid pagination parameters' });
    }

    const stats = await urlService.getStats(statsCode, limit, offset);

    if (!stats) {
      return res.status(404).json({ error: 'Stats not found' });
    }

    res.json(stats);
  } catch (error) {
    console.error('Error getting stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const { statsCode } = req.params;

    const analytics = await urlService.getAnalytics(statsCode);

    if (!analytics) {
      return res.status(404).json({ error: 'Analytics not found' });
    }

    res.json(analytics);
  } catch (error) {
    console.error('Error getting analytics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
