import axios from 'axios';
import { 
  LoginRequest, 
  LoginResponse, 
  VerificationCodeRequest,
  VerifyCodeResponse,
  GenerateCodeRequest,
  GenerateCodeResponse,
  UserFromDB,
  VerificationCodeFromDB 
} from '../types/auth.types';
import { 
  API_ENDPOINTS, 
  API_TIMEOUTS, 
  DEFAULT_HEADERS
} from '../config/api.config';

export const authAPI = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    try {
      // Получаем всех пользователей
      const usersResponse = await axios.get<UserFromDB[]>(API_ENDPOINTS.USERS.BASE, {
        timeout: API_TIMEOUTS.LOGIN,
        headers: DEFAULT_HEADERS,
      });
      const users = usersResponse.data;
      
      // Ищем пользователя по email и password
      const user = users.find((u: UserFromDB) => 
        u.email === credentials.email && u.password === credentials.password
      );

      if (!user) {
        throw new Error('INVALID_CREDENTIALS');
      }

      // Возвращаем успешный ответ
      return {
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
          },
          token: user.token,
        },
      };
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new Error('USER_NOT_FOUND');
      }
      throw error;
    }
  },

  getMe: async (token: string) => {
    const response = await axios.get(API_ENDPOINTS.USERS.BASE, {
      headers: {
        ...DEFAULT_HEADERS,
        Authorization: `Bearer ${token}`,
      },
      timeout: API_TIMEOUTS.DEFAULT,
    });
    return response.data;
  },

  verifyCode: async (data: VerificationCodeRequest): Promise<VerifyCodeResponse> => {
    try {
      console.log('🔍 Проверяем код:', { email: data.email, code: data.code });
      
      // Получаем коды подтверждения
      const codesResponse = await axios.get<VerificationCodeFromDB[]>(API_ENDPOINTS.VERIFICATION_CODES.BASE, {
        timeout: API_TIMEOUTS.VERIFY_CODE,
        headers: DEFAULT_HEADERS,
      });
      const codes = codesResponse.data;
      console.log('📋 Доступные коды:', codes);
      
      // Получаем пользователей
      const usersResponse = await axios.get<UserFromDB[]>(API_ENDPOINTS.USERS.BASE, {
        timeout: API_TIMEOUTS.VERIFY_CODE,
        headers: DEFAULT_HEADERS,
      });
      const users = usersResponse.data;
      
      // Ищем код верификации для данного email
      const userCodes = codes.filter((c: VerificationCodeFromDB) => 
        c.email === data.email && !c.isUsed
      );
      
      // Сортируем по времени создания (самый новый первый)
      userCodes.sort((a, b) => {
        const aTime = new Date(a.createdAt || 0).getTime();
        const bTime = new Date(b.createdAt || 0).getTime();
        return bTime - aTime;
      });
      
      console.log('📋 Все коды для пользователя:', userCodes);
      
      const verificationCode = userCodes.find((c: VerificationCodeFromDB) => 
        c.code === data.code
      );
      
      console.log('🎯 Найденный код:', verificationCode);

      if (!verificationCode) {
        // Проверяем, есть ли неиспользованные коды для этого email
        const hasUnusedCodes = userCodes.length > 0;
        const errorMessage = hasUnusedCodes 
          ? 'Invalid verification code' 
          : 'Code not found. Please request a new code';
        
        throw new Error(`INVALID_CODE:${errorMessage}`);
      }

      // Проверяем срок действия
      if (new Date(verificationCode.expiresAt) < new Date()) {
        throw new Error('CODE_EXPIRED:Verification code expired. Please request a new code');
      }

      // Проверяем количество попыток
      if (verificationCode.attempts >= 3) {
        throw new Error('TOO_MANY_ATTEMPTS:Too many attempts. Please request a new code');
      }

      // Находим пользователя
      const user = users.find((u: UserFromDB) => u.email === data.email);
      
      if (!user) {
        throw new Error('USER_NOT_FOUND:User not found');
      }

      // Удаляем использованный код через POST запрос
      try {
        const deleteCodeData = {
          id: verificationCode.id,
          email: verificationCode.email,
          code: verificationCode.code,
          expiresAt: verificationCode.expiresAt,
          attempts: verificationCode.attempts + 1,
          isUsed: true,
          createdAt: verificationCode.createdAt || new Date().toISOString(),
          usedAt: new Date().toISOString(),
          ipAddress: data.ipAddress,
          userAgent: data.userAgent,
          deviceInfo: navigator.userAgent
        };
        
        // Create record for used code
        await axios.post(API_ENDPOINTS.USED_CODES.BASE, deleteCodeData, {
          timeout: API_TIMEOUTS.VERIFY_CODE,
          headers: DEFAULT_HEADERS,
        });
        console.log('Code marked as used');
        
        // Delete original code
        await axios.delete(API_ENDPOINTS.VERIFICATION_CODES.BY_ID(String(verificationCode.id)), {
          timeout: API_TIMEOUTS.VERIFY_CODE,
          headers: DEFAULT_HEADERS,
        });
        console.log('Original code deleted');
        
        return {
          success: true,
          message: 'Code successfully verified',
          data: {
            user: {
              id: user.id,
              email: user.email,
              name: user.name,
            },
            token: user.token,
          },
        };
        
      } catch (deleteError) {
        console.warn('Failed to delete used code:', deleteError);
        // Even if failed to delete code, return success
        return {
          success: true,
          message: 'Code successfully verified',
          data: {
            user: {
              id: user.id,
              email: user.email,
              name: user.name,
            },
            token: user.token,
          },
        };
      }
    } catch (error) {
      console.error('Code verification error:', error);
      
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new Error('CODE_NOT_FOUND:Code not found');
      }
      
      // If this is our custom error with message
      if (error instanceof Error && error.message.includes(':')) {
        throw error;
      }
      
      throw new Error('SERVER_ERROR:Internal server error. Please try again later');
    }
  },

  // Generate new code
  generateNewCode: async (data: GenerateCodeRequest): Promise<GenerateCodeResponse> => {
    try {
      console.log('Generating new code for:', data.email);
      
      // Check cooldown for this email
      const codesResponse = await axios.get<VerificationCodeFromDB[]>(API_ENDPOINTS.VERIFICATION_CODES.BASE, {
        timeout: API_TIMEOUTS.DEFAULT,
        headers: DEFAULT_HEADERS,
      });
      const codes = codesResponse.data;
      
      const recentCodes = codes.filter((c: VerificationCodeFromDB) => 
        c.email === data.email && 
        new Date(c.createdAt || 0) > new Date(Date.now() - 60 * 1000) // Последние 60 секунд
      );
      
      if (recentCodes.length > 0) {
        const lastCodeTime = new Date(recentCodes[0].createdAt || 0);
        const cooldownTime = 60 - Math.floor((Date.now() - lastCodeTime.getTime()) / 1000);
        
        if (cooldownTime > 0) {
            throw new Error(`COOLDOWN_ACTIVE:Resend available in ${cooldownTime} seconds`);
        }
      }
      
      // Generate new 6-digit code
      const newCode = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 minutes

      const newCodeData = {
        email: data.email,
        code: newCode,
        expiresAt,
        attempts: 0,
        isUsed: false,
        createdAt: new Date().toISOString(),
        ipAddress: data.ipAddress,
        userAgent: data.userAgent,
        deviceInfo: navigator.userAgent
      };

      // Create new code
      const response = await axios.post(API_ENDPOINTS.VERIFICATION_CODES.BASE, newCodeData, {
        timeout: API_TIMEOUTS.DEFAULT,
        headers: DEFAULT_HEADERS,
      });
      console.log('New code created:', newCode);
      console.log('Server response:', response.data);

      return {
        success: true,
        message: 'New code successfully generated',
        data: { 
          code: newCode,
          expiresAt,
          attemptsLeft: 3
        }
      };
    } catch (error) {
      console.error('Code generation error:', error);
      
      // If this is our custom error with message
      if (error instanceof Error && error.message.includes(':')) {
        throw error;
      }
      
      throw new Error('SERVER_ERROR:Code generation error. Please try again later');
    }
  },
};

