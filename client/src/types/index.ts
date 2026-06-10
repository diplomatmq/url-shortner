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

export interface Stats {
  originalUrl: string;
  shortCode: string;
  totalClicks: number;
  createdAt: string;
  clicks: Click[];
  analytics: {
    clicksByDate: Array<{ date: string; count: number }>;
    clicksByCountry: Array<{ country: string; count: number }>;
    clicksByBrowser: Array<{ browser: string; count: number }>;
    clicksByOs: Array<{ os: string; count: number }>;
  };
}
