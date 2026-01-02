export const APP_NAME = 'Mustafa Admin Panel';
export const APP_VERSION = '1.0.0';

export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

export const DATE_FORMAT = 'YYYY-MM-DD';
export const TIME_FORMAT = 'HH:mm:ss';
export const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
];

export const DEFAULT_LANGUAGE = 'en';

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
export const ALLOWED_DOCUMENT_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];

export const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export const DEBOUNCE_DELAY = 300; // milliseconds
export const NOTIFICATION_DURATION = 4; // seconds

export const LOCAL_STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
  SIDEBAR_COLLAPSED: 'sidebar_collapsed',
  TABLE_PREFERENCES: 'table_preferences',
  SAVED_FILTERS: 'saved_filters',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    ME: '/auth/me',
  },
  USERS: {
    LIST: '/users',
    DETAIL: '/users/:id',
    CREATE: '/users',
    UPDATE: '/users/:id',
    DELETE: '/users/:id',
    ACTIVATE: '/users/:id/activate',
    DEACTIVATE: '/users/:id/deactivate',
  },
  ROLES: {
    LIST: '/roles',
    DETAIL: '/roles/:id',
    CREATE: '/roles',
    UPDATE: '/roles/:id',
    DELETE: '/roles/:id',
  },
  PERMISSIONS: {
    LIST: '/permissions',
    BY_MODULE: '/permissions/by-module',
  },
  ORDERS: {
    LIST: '/orders',
    DETAIL: '/orders/:id',
    CREATE: '/orders',
    UPDATE: '/orders/:id',
    DELETE: '/orders/:id',
    APPROVE: '/orders/:id/approve',
    REJECT: '/orders/:id/reject',
    COMMENTS: '/orders/:id/comments',
    ATTACHMENTS: '/orders/:id/attachments',
  },
  POSTS: {
    LIST: '/posts',
    DETAIL: '/posts/:id',
    CREATE: '/posts',
    UPDATE: '/posts/:id',
    DELETE: '/posts/:id',
    PUBLISH: '/posts/:id/publish',
    UNPUBLISH: '/posts/:id/unpublish',
  },
  DASHBOARD: {
    STATS: '/dashboard/stats',
    ACTIVITY: '/dashboard/activity',
    ORDERS_TREND: '/dashboard/orders-trend',
    REVENUE_TREND: '/dashboard/revenue-trend',
    TOP_PRODUCTS: '/dashboard/top-products',
    RECENT_ORDERS: '/dashboard/recent-orders',
  },
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_AS_READ: '/notifications/:id/read',
    MARK_ALL_AS_READ: '/notifications/read-all',
    DELETE: '/notifications/:id',
  },
  AUDIT: {
    LIST: '/audit-logs',
    DETAIL: '/audit-logs/:id',
  },
  SETTINGS: {
    COMPANY: '/settings/company',
    SYSTEM: '/settings/system',
    THEME: '/settings/theme',
    NOTIFICATIONS: '/settings/notifications',
    SECURITY: '/settings/security',
  },
  FEATURE_FLAGS: {
    LIST: '/feature-flags',
    UPDATE: '/feature-flags/:id',
  },
  REPORTS: {
    TEMPLATES: '/reports/templates',
    GENERATE: '/reports/generate',
    SAVED: '/reports/saved',
  },
  HEALTH: {
    STATUS: '/health/status',
    METRICS: '/health/metrics',
  },
  SEARCH: {
    GLOBAL: '/search',
  },
  IMPERSONATION: {
    START: '/impersonation/start',
    STOP: '/impersonation/stop',
  },
};
