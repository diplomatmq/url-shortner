import 'dotenv/config';

interface EnvConfig {
  DATABASE_URL: string;
  PORT: number;
  BASE_URL: string;
  FRONTEND_BASE_URL: string;
  GEO_API_URL: string;
  GEO_FALLBACK_API_URL: string;
}

function validateEnv(): EnvConfig {
  const errors: string[] = [];

  const requiredEnvVars = [
    'DATABASE_URL',
    'BASE_URL',
    'FRONTEND_BASE_URL',
    'GEO_API_URL',
    'GEO_FALLBACK_API_URL',
  ] as const;

  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      errors.push(`Environment variable ${envVar} is required but not set`);
    }
  }

  const port = parseInt(process.env.PORT || '3000', 10);
  if (isNaN(port) || port < 1 || port > 65535) {
    errors.push('Environment variable PORT must be a valid port number (1-65535)');
  }

  const urlEnvVars = ['BASE_URL', 'FRONTEND_BASE_URL', 'GEO_API_URL', 'GEO_FALLBACK_API_URL'] as const;
  for (const envVar of urlEnvVars) {
    const value = process.env[envVar];
    if (value) {
      try {
        const url = new URL(value);
        if (envVar === 'BASE_URL' || envVar === 'FRONTEND_BASE_URL') {
          if (url.protocol !== 'http:' && url.protocol !== 'https:') {
            errors.push(`${envVar} must use http or https protocol`);
          }
        }
      } catch {
        errors.push(`${envVar} is not a valid URL`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('Environment validation failed:');
    errors.forEach((error) => console.error(`  - ${error}`));
    console.error('\n check .env');
    process.exit(1);
  }

  return {
    DATABASE_URL: process.env.DATABASE_URL!,
    PORT: port,
    BASE_URL: process.env.BASE_URL!,
    FRONTEND_BASE_URL: process.env.FRONTEND_BASE_URL!,
    GEO_API_URL: process.env.GEO_API_URL!,
    GEO_FALLBACK_API_URL: process.env.GEO_FALLBACK_API_URL!,
  };
}

export const env = validateEnv();
