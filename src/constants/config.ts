// App Configuration Constants

export const API_CONFIG = {
  BASE_URL: 'http://localhost:5000/api',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
  DATABASE_URL: 'postgresql://postgres:SrOOzrgZLlfdlWAfnqTWiWdvClajCDBd@hopper.proxy.rlwy.net:46337/tajir_pos',
};

export const APP_CONFIG = {
  NAME: 'Tajir POS',
  VERSION: '1.0.0',
  BUILD_NUMBER: '1',
  SUPPORT_EMAIL: 'support@tajir.com',
  PRIVACY_POLICY_URL: 'https://tajir.com/privacy',
  TERMS_OF_SERVICE_URL: 'https://tajir.com/terms',
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  OFFLINE_DATA: 'offline_data',
  SYNC_QUEUE: 'sync_queue',
  APP_SETTINGS: 'app_settings',
  THEME_MODE: 'theme_mode',
  LANGUAGE: 'language',
  BIOMETRIC_ENABLED: 'biometric_enabled',
  NOTIFICATIONS_ENABLED: 'notifications_enabled',
};

export const FEATURE_FLAGS = {
  OFFLINE_MODE: true,
  BIOMETRIC_AUTH: true,
  PUSH_NOTIFICATIONS: true,
  BARCODE_SCANNING: true,
  VOICE_INPUT: false,
  ADVANCED_ANALYTICS: true,
  LOYALTY_PROGRAM: true,
  EXPENSE_TRACKING: true,
  EMPLOYEE_MANAGEMENT: true,
  MULTI_LOCATION: false,
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  LOAD_MORE_THRESHOLD: 5,
};

export const SYNC_CONFIG = {
  AUTO_SYNC_INTERVAL: 5 * 60 * 1000, // 5 minutes
  MAX_RETRY_ATTEMPTS: 5,
  BATCH_SIZE: 50,
  CONFLICT_RESOLUTION: 'server_wins', // 'server_wins' | 'client_wins' | 'manual'
};

export const SECURITY_CONFIG = {
  SESSION_TIMEOUT: 24 * 60 * 60 * 1000, // 24 hours
  TOKEN_REFRESH_THRESHOLD: 5 * 60 * 1000, // 5 minutes
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutes
  PASSWORD_MIN_LENGTH: 8,
  REQUIRE_SPECIAL_CHARS: true,
};

export const NOTIFICATION_CONFIG = {
  LOW_STOCK_THRESHOLD: 10,
  DAILY_SALES_REPORT: true,
  PAYMENT_REMINDERS: true,
  SYSTEM_UPDATES: true,
  PROMOTIONAL_MESSAGES: false,
};

export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  DIGITAL_WALLET: 'digital_wallet',
  BANK_TRANSFER: 'bank_transfer',
  LOYALTY_POINTS: 'loyalty_points',
} as const;

export const LOYALTY_CONFIG = {
  POINTS_PER_CURRENCY: 1, // 1 point per currency unit
  MIN_REDEMPTION_AMOUNT: 100,
  POINT_EXPIRY_DAYS: 365,
  TIER_UPGRADE_THRESHOLDS: {
    SILVER: 1000,
    GOLD: 5000,
    PLATINUM: 10000,
  },
  TIER_BENEFITS: {
    BRONZE: { discount: 0, points_multiplier: 1 },
    SILVER: { discount: 5, points_multiplier: 1.1 },
    GOLD: { discount: 10, points_multiplier: 1.2 },
    PLATINUM: { discount: 15, points_multiplier: 1.5 },
  },
};

export const INVENTORY_CONFIG = {
  DEFAULT_MIN_STOCK_LEVEL: 10,
  STOCK_ALERT_THRESHOLD: 5,
  AUTO_REORDER_ENABLED: false,
  BATCH_UPDATE_LIMIT: 100,
  IMAGE_COMPRESSION_QUALITY: 0.8,
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
};

export const SALES_CONFIG = {
  DEFAULT_VAT_RATE: 15, // 15%
  MAX_DISCOUNT_PERCENTAGE: 50,
  ALLOW_NEGATIVE_STOCK: false,
  AUTO_COMPLETE_PAYMENT: true,
  RECEIPT_TEMPLATE: 'default',
  SPLIT_PAYMENT_MAX_PARTS: 4,
};

export const ANALYTICS_CONFIG = {
  TRACK_USER_ACTIONS: true,
  TRACK_PERFORMANCE: true,
  TRACK_ERRORS: true,
  SEND_ANONYMOUS_DATA: false,
  DATA_RETENTION_DAYS: 90,
};

export const LOCALIZATION = {
  DEFAULT_LANGUAGE: 'en',
  SUPPORTED_LANGUAGES: ['en', 'ar'],
  RTL_LANGUAGES: ['ar'],
  DATE_FORMAT: 'YYYY-MM-DD',
  TIME_FORMAT: 'HH:mm:ss',
  CURRENCY_FORMAT: {
    symbol: '$',
    position: 'before',
    decimal_places: 2,
  },
};

export const PERFORMANCE_CONFIG = {
  IMAGE_CACHE_SIZE: 50 * 1024 * 1024, // 50MB
  DATABASE_CACHE_SIZE: 100 * 1024 * 1024, // 100MB
  MAX_CONCURRENT_REQUESTS: 5,
  REQUEST_TIMEOUT: 30000,
  DEBOUNCE_DELAY: 300,
  THROTTLE_DELAY: 1000,
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection error. Please check your internet connection.',
  AUTHENTICATION_ERROR: 'Authentication failed. Please log in again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  PERMISSION_ERROR: 'You don\'t have permission to perform this action.',
  OFFLINE_ERROR: 'You are currently offline. Changes will be synced when connection is restored.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',
};

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in.',
  LOGOUT_SUCCESS: 'Successfully logged out.',
  DATA_SAVED: 'Data saved successfully.',
  DATA_SYNCED: 'Data synchronized successfully.',
  PAYMENT_SUCCESS: 'Payment processed successfully.',
  PRODUCT_ADDED: 'Product added to cart.',
  CUSTOMER_CREATED: 'Customer created successfully.',
  STOCK_UPDATED: 'Stock updated successfully.',
  SETTINGS_SAVED: 'Settings saved successfully.',
};

export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s\-\(\)]+$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  BARCODE: /^[0-9]{8,13}$/,
  SKU: /^[A-Z0-9\-_]+$/,
};

export const FILE_TYPES = {
  IMAGE: ['image/jpeg', 'image/png', 'image/webp'],
  DOCUMENT: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  SPREADSHEET: ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
};

export const LIMITS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_PRODUCT_IMAGES: 5,
  MAX_CUSTOMER_NOTES: 500,
  MAX_BILL_NOTES: 200,
  MAX_SEARCH_RESULTS: 100,
  MAX_RECENT_ITEMS: 10,
};
