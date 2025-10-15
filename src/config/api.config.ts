/**
 * Конфигурация API endpoints
 * Централизованное управление всеми URL для API запросов
 */

// Базовый URL для API
export const API_BASE_URL = 'http://localhost:3001';

// Основные API endpoints
export const API_ENDPOINTS = {
  // Аутентификация
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    ME: `${API_BASE_URL}/api/auth/me`,
    VERIFY_CODE: `${API_BASE_URL}/api/auth/verify-code`,
    GENERATE_CODE: `${API_BASE_URL}/api/auth/generate-code`,
  },
  
  // Пользователи
  USERS: {
    BASE: `${API_BASE_URL}/users`,
    BY_ID: (id: string) => `${API_BASE_URL}/users/${id}`,
  },
  
  // Коды подтверждения
  VERIFICATION_CODES: {
    BASE: `${API_BASE_URL}/verificationCodes`,
    BY_ID: (id: string) => `${API_BASE_URL}/verificationCodes/${id}`,
    BY_EMAIL: (email: string) => `${API_BASE_URL}/verificationCodes?email=${email}`,
  },
  
  // Использованные коды
  USED_CODES: {
    BASE: `${API_BASE_URL}/usedCodes`,
    BY_ID: (id: string) => `${API_BASE_URL}/usedCodes/${id}`,
  },
  
  // Попытки входа
  LOGIN_ATTEMPTS: {
    BASE: `${API_BASE_URL}/loginAttempts`,
    BY_ID: (id: string) => `${API_BASE_URL}/loginAttempts/${id}`,
  },
} as const;

// HTTP методы
export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
} as const;

// HTTP статус коды
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// Типы ошибок API
export const API_ERROR_TYPES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_EMAIL: 'INVALID_EMAIL',
  USER_NOT_FOUND: 'USER_NOT_FOUND',
  INVALID_PASSWORD: 'INVALID_PASSWORD',
  TOO_MANY_REQUESTS: 'TOO_MANY_REQUESTS',
  SERVER_ERROR: 'SERVER_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  INVALID_CODE: 'INVALID_CODE',
  CODE_NOT_FOUND: 'CODE_NOT_FOUND',
  CODE_EXPIRED: 'CODE_EXPIRED',
  CODE_ALREADY_USED: 'CODE_ALREADY_USED',
  UNAUTHORIZED: 'UNAUTHORIZED',
  INVALID_TOKEN: 'INVALID_TOKEN',
} as const;

// Таймауты для запросов
export const API_TIMEOUTS = {
  DEFAULT: 10000, // 10 секунд
  LOGIN: 5000,    // 5 секунд для логина
  VERIFY_CODE: 3000, // 3 секунды для верификации кода
} as const;

// Заголовки по умолчанию
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
} as const;

// Настройки для разных окружений
export const API_CONFIG = {
  DEVELOPMENT: {
    BASE_URL: 'http://localhost:3001',
    TIMEOUT: 10000,
    RETRY_ATTEMPTS: 1,
  },
  PRODUCTION: {
    BASE_URL: 'https://api.example.com',
    TIMEOUT: 5000,
    RETRY_ATTEMPTS: 3,
  },
} as const;

// Получение текущей конфигурации
export const getCurrentConfig = () => {
  const isProduction = typeof window !== 'undefined' && window.location.hostname !== 'localhost';
  return isProduction ? API_CONFIG.PRODUCTION : API_CONFIG.DEVELOPMENT;
};

// Утилиты для работы с API
export const API_UTILS = {
  // Создание URL с параметрами
  buildUrl: (baseUrl: string, params?: Record<string, string | number>) => {
    if (!params) return baseUrl;
    
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, String(value));
    });
    
    return `${baseUrl}?${searchParams.toString()}`;
  },
  
  // Проверка успешности ответа
  isSuccessResponse: (status: number) => {
    return status >= 200 && status < 300;
  },
  
  // Проверка ошибки клиента
  isClientError: (status: number) => {
    return status >= 400 && status < 500;
  },
  
  // Проверка ошибки сервера
  isServerError: (status: number) => {
    return status >= 500 && status < 600;
  },
} as const;
