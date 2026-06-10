import axios from 'axios';

interface GeoLocationData {
  country?: string;
  city?: string;
  region?: string;
}

export class GeoLocationService {
  private cache = new Map<string, GeoLocationData>();
  private primaryApi = process.env.GEO_API_URL || 'http://ip-api.com/json';
  private fallbackApi = process.env.GEO_FALLBACK_API_URL || 'https://ipwho.is';

  async getLocation(ip: string): Promise<GeoLocationData | null> {
    if (ip === 'unknown' || ip === '::1' || ip.startsWith('127.')) {
      return { country: 'Local', city: 'Local', region: 'Local' };
    }

    if (this.cache.has(ip)) {
      return this.cache.get(ip)!;
    }

    try {
      // Try primary API (ip-api.com)
      const response = await axios.get(`${this.primaryApi}/${ip}`, {
        timeout: 3000,
      });

      if (response.data.status === 'success') {
        const geoData = {
          country: response.data.country,
          city: response.data.city,
          region: response.data.regionName,
        };
        
        this.cache.set(ip, geoData);
        return geoData;
      }
    } catch (error) {
      console.error('Primary geo API failed, trying fallback:', error);
      
      // Try fallback API (ipwho.is)
      try {
        const fallbackResponse = await axios.get(`${this.fallbackApi}/${ip}`, {
          timeout: 3000,
        });

        if (fallbackResponse.data.success !== false) {
          const geoData = {
            country: fallbackResponse.data.country,
            city: fallbackResponse.data.city,
            region: fallbackResponse.data.region,
          };
          
          this.cache.set(ip, geoData);
          return geoData;
        }
      } catch (fallbackError) {
        console.error('Fallback geo API also failed:', fallbackError);
      }
    }

    return null;
  }
}
