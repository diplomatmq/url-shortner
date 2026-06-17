import { prisma } from '../utils/prisma';
import { nanoid } from 'nanoid';
import { env } from '../config/env';

export class UrlService {
  async createShortUrl(originalUrl: string) {
    const shortCode = nanoid(8);
    const statsCode = nanoid(12);

    const url = await prisma.url.create({
      data: {
        originalUrl,
        shortCode,
        statsCode,
      },
    });

    return {
      originalUrl: url.originalUrl,
      shortUrl: `${env.BASE_URL}/${url.shortCode}`,
      statsUrl: `${env.FRONTEND_BASE_URL}/stats/${url.statsCode}`,
      shortCode: url.shortCode,
      statsCode: url.statsCode,
    };
  }

  async getByShortCode(shortCode: string) {
    return await prisma.url.findUnique({
      where: { shortCode },
    });
  }

  async getStats(statsCode: string, limit: number = 100, offset: number = 0) {
    const url = await prisma.url.findUnique({
      where: { statsCode },
      include: {
        clicks: {
          orderBy: { clickedAt: 'desc' },
          take: limit,
          skip: offset,
        },
      },
    });

    if (!url) {
      return null;
    }

    // Get total count for pagination
    const totalClicks = await prisma.click.count({
      where: { urlId: url.id },
    });

    const clicksByDate = url.clicks.reduce((acc, click) => {
      const date = click.clickedAt.toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const clicksByCountry = url.clicks.reduce((acc, click) => {
      const country = click.country || 'Unknown';
      acc[country] = (acc[country] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const clicksByBrowser = url.clicks.reduce((acc, click) => {
      const browser = click.browser || 'Unknown';
      acc[browser] = (acc[browser] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const clicksByOs = url.clicks.reduce((acc, click) => {
      const os = click.os || 'Unknown';
      acc[os] = (acc[os] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      totalClicks,
      createdAt: url.createdAt,
      clicks: url.clicks.map(click => ({
        id: click.id,
        ip: click.ip,
        country: click.country,
        city: click.city,
        region: click.region,
        browser: click.browser,
        browserVersion: click.browserVersion,
        os: click.os,
        device: click.device,
        clickedAt: click.clickedAt,
      })),
      pagination: {
        total: totalClicks,
        limit,
        offset,
        hasMore: offset + limit < totalClicks,
      },
      analytics: {
        clicksByDate: Object.entries(clicksByDate).map(([date, count]) => ({ date, count })),
        clicksByCountry: Object.entries(clicksByCountry).map(([country, count]) => ({ country, count })),
        clicksByBrowser: Object.entries(clicksByBrowser).map(([browser, count]) => ({ browser, count })),
        clicksByOs: Object.entries(clicksByOs).map(([os, count]) => ({ os, count })),
      },
    };
  }

  async getAnalytics(statsCode: string) {
    const url = await prisma.url.findUnique({
      where: { statsCode },
      include: {
        clicks: true,
      },
    });

    if (!url) {
      return null;
    }

    const totalClicks = url.clicks.length;

    const clicksByDate = url.clicks.reduce((acc, click) => {
      const date = click.clickedAt.toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const clicksByCountry = url.clicks.reduce((acc, click) => {
      const country = click.country || 'Unknown';
      acc[country] = (acc[country] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const clicksByBrowser = url.clicks.reduce((acc, click) => {
      const browser = click.browser || 'Unknown';
      acc[browser] = (acc[browser] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const clicksByOs = url.clicks.reduce((acc, click) => {
      const os = click.os || 'Unknown';
      acc[os] = (acc[os] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      totalClicks,
      createdAt: url.createdAt,
      analytics: {
        clicksByDate: Object.entries(clicksByDate).map(([date, count]) => ({ date, count })),
        clicksByCountry: Object.entries(clicksByCountry).map(([country, count]) => ({ country, count })),
        clicksByBrowser: Object.entries(clicksByBrowser).map(([browser, count]) => ({ browser, count })),
        clicksByOs: Object.entries(clicksByOs).map(([os, count]) => ({ os, count })),
      },
    };
  }
}
