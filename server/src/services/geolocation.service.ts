import axios from 'axios';
import { env } from '../config/env';

interface GeoLocationData {
  country?: string;
  city?: string;
  region?: string;
}

interface CacheEntry {
  data: GeoLocationData;
  timestamp: number;
}

const CACHE_TTL = 2 * 24 * 60 * 60 * 1000;
const MAX_CACHE_SIZE = 10000;

export class GeoLocationService {
  private cache = new Map<string, CacheEntry>();

  async getLocation(ip: string): Promise<GeoLocationData | null> {
    if (ip === 'unknown' || ip === '::1' || ip.startsWith('127.')) {
      return { country: 'Local', city: 'Local', region: 'Local' };
    }

    const cached = this.cache.get(ip);
    if (cached) {
      const isExpired = Date.now() - cached.timestamp > CACHE_TTL;
      if (!isExpired) {
        return cached.data;
      }
      this.cache.delete(ip);
    }

    if (this.cache.size >= MAX_CACHE_SIZE) {
      this.evictOldest();
    }

    try {
      const response = await axios.get(`${env.GEO_API_URL}/${ip}`, {
        timeout: 3000,
      });

      if (response.data.status === 'success') {
        const geoData = {
          country: response.data.country,
          city: response.data.city,
          region: response.data.regionName,
        };
        
        this.cache.set(ip, { data: geoData, timestamp: Date.now() });
        return geoData;
      }
    } catch (error) {
      console.error('Primary geo API failed, trying fallback:', error);
      
      try {
        const fallbackResponse = await axios.get(`${env.GEO_FALLBACK_API_URL}/${ip}`, {
          timeout: 3000,
        });

        if (fallbackResponse.data.success !== false) {
          const geoData = {
            country: fallbackResponse.data.country,
            city: fallbackResponse.data.city,
            region: fallbackResponse.data.region,
          };
          
          this.cache.set(ip, { data: geoData, timestamp: Date.now() });
          return geoData;
        }
      } catch (fallbackError) {
        console.error('Fallback geo API also failed:', fallbackError);
      }
    }

    return null;
  }

  private evictOldest(): void {
    const entries = Array.from(this.cache.entries());
    entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
    
    const toRemove = Math.floor(MAX_CACHE_SIZE * 0.2);
    for (let i = 0; i < toRemove; i++) {
      this.cache.delete(entries[i][0]);
    }
  }
}
