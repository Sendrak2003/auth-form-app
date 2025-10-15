export interface User {
  id: number;
  email: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiError {
  error: string;
  message: string;
  fields?: Record<string, string | null>;
}

export interface FieldErrors {
  email?: string;
  password?: string;
  code?: string;
}

export interface VerifyCodeRequest {
  code: string;
  email: string;
}

export interface VerifyCodeResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface UserFromDB {
  id: number;
  email: string;
  password: string;
  name: string;
  token: string;
}

export interface VerificationCodeFromDB {
  id: number | string;
  email: string;
  code: string;
  expiresAt: string;
  attempts: number;
  isUsed: boolean;
  createdAt?: string;
  usedAt?: string;
  ipAddress?: string;
  userAgent?: string;
  deviceInfo?: string;
}

export interface VerificationCodeRequest {
  email: string;
  code: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface VerificationCodeResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
    codeId: number | string;
  };
}

export interface GenerateCodeRequest {
  email: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface GenerateCodeResponse {
  success: boolean;
  message: string;
  data: {
    code: string;
    expiresAt: string;
    attemptsLeft: number;
  };
}

export interface VerificationCodeFieldErrors {
  code?: string;
  email?: string;
}

export interface VerificationCodeApiError {
  error: string;
  message: string;
  fields?: Record<string, string | null>;
  attemptsLeft?: number;
  cooldownUntil?: string;
}

