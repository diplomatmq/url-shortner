export interface Click {
  id: string;
  ip: string;
  country?: string;
  city?: string;
  region?: string;
  browser?: string;
  browserVersion?: string;
  os?: string;
  device?: string;
  clickedAt: string;
}

export interface Analytics {
  clicksByDate: Array<{ date: string; count: number }>;
  clicksByCountry: Array<{ country: string; count: number }>;
  clicksByBrowser: Array<{ browser: string; count: number }>;
  clicksByOs: Array<{ os: string; count: number }>;
}

export interface Stats {
  originalUrl: string;
  shortCode: string;
  totalClicks: number;
  createdAt: string;
  clicks: Click[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
  analytics: Analytics;
}

export interface AnalyticsResponse {
  originalUrl: string;
  shortCode: string;
  totalClicks: number;
  createdAt: string;
  analytics: Analytics;
}

export interface ShortenUrlResponse {
  originalUrl: string;
  shortUrl: string;
  statsUrl: string;
  shortCode: string;
  statsCode: string;
}
