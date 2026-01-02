export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  APP_ENV: import.meta.env.VITE_APP_ENV || 'development',
  ENABLE_MOCK: import.meta.env.VITE_ENABLE_MOCK === 'true' || true,
  LOG_LEVEL: import.meta.env.VITE_LOG_LEVEL || 'info',
};

export const isDevelopment = ENV.APP_ENV === 'development';
export const isProduction = ENV.APP_ENV === 'production';
export const isMockEnabled = ENV.ENABLE_MOCK;
