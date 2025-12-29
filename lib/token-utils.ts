// Token utility functions for JWT handling and validation

export interface TokenPayload {
  sub: string;
  email: string;
  organization?: string;
  role?: string;
  exp: number;
  iat: number;
  [key: string]: any;
}

export class TokenUtils {
  /**
   * Decode JWT token without verification (client-side only)
   * @param token JWT token string
   * @returns Decoded token payload or null if invalid
   */
  static decodeToken(token: string): TokenPayload | null {
    try {
      if (!token || typeof token !== 'string') {
        return null;
      }

      const parts = token.split('.');
      if (parts.length !== 3) {
        return null;
      }

      const payload = parts[1];
      const decoded = atob(payload);
      return JSON.parse(decoded);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  /**
   * Check if token is expired
   * @param token JWT token string
   * @returns true if expired, false if valid, null if invalid token
   */
  static isTokenExpired(token: string): boolean | null {
    const payload = TokenUtils.decodeToken(token);
    if (!payload || !payload.exp) {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    return payload.exp < now;
  }

  /**
   * Check if token will expire soon (within specified minutes)
   * @param token JWT token string
   * @param minutesBeforeExpiry Minutes before expiry to consider "soon"
   * @returns true if expires soon, false if not, null if invalid token
   */
  static isTokenExpiringSoon(token: string, minutesBeforeExpiry: number = 5): boolean | null {
    const payload = TokenUtils.decodeToken(token);
    if (!payload || !payload.exp) {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    const timeUntilExpiry = payload.exp - now;
    const minutesUntilExpiry = timeUntilExpiry / 60;

    return minutesUntilExpiry <= minutesBeforeExpiry;
  }

  /**
   * Get time until token expires in seconds
   * @param token JWT token string
   * @returns seconds until expiry, or null if invalid token
   */
  static getTimeUntilExpiry(token: string): number | null {
    const payload = TokenUtils.decodeToken(token);
    if (!payload || !payload.exp) {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    return Math.max(0, payload.exp - now);
  }

  /**
   * Get token expiry date
   * @param token JWT token string
   * @returns Date object of expiry, or null if invalid token
   */
  static getTokenExpiryDate(token: string): Date | null {
    const payload = TokenUtils.decodeToken(token);
    if (!payload || !payload.exp) {
      return null;
    }

    return new Date(payload.exp * 1000);
  }

  /**
   * Check if token is valid (not expired and properly formatted)
   * @param token JWT token string
   * @returns true if valid, false otherwise
   */
  static isTokenValid(token: string): boolean {
    if (!token || typeof token !== 'string') {
      return false;
    }

    const isExpired = TokenUtils.isTokenExpired(token);
    return isExpired === false; // false means not expired, null means invalid format
  }

  /**
   * Get token information for debugging
   * @param token JWT token string
   * @returns Token information object
   */
  static getTokenInfo(token: string): {
    isValid: boolean;
    isExpired: boolean | null;
    isExpiringSoon: boolean | null;
    timeUntilExpiry: number | null;
    expiryDate: Date | null;
    payload: TokenPayload | null;
  } {
    const payload = TokenUtils.decodeToken(token);
    const isExpired = TokenUtils.isTokenExpired(token);
    const isExpiringSoon = TokenUtils.isTokenExpiringSoon(token);
    const timeUntilExpiry = TokenUtils.getTimeUntilExpiry(token);
    const expiryDate = TokenUtils.getTokenExpiryDate(token);

    return {
      isValid: TokenUtils.isTokenValid(token),
      isExpired,
      isExpiringSoon,
      timeUntilExpiry,
      expiryDate,
      payload
    };
  }

  /**
   * Clear all authentication tokens from localStorage
   */
  static clearTokens(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
    }
  }

  /**
   * Get stored access token
   * @returns Access token or null
   */
  static getAccessToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('accessToken');
    }
    return null;
  }

  /**
   * Get stored refresh token
   * @returns Refresh token or null
   */
  static getRefreshToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('refreshToken');
    }
    return null;
  }

  /**
   * Store tokens in localStorage
   * @param accessToken Access token
   * @param refreshToken Refresh token
   */
  static storeTokens(accessToken: string, refreshToken: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
    }
  }

  /**
   * Check if user should be redirected to login
   * @param token JWT token string
   * @returns true if should redirect to login
   */
  static shouldRedirectToLogin(token: string): boolean {
    const isExpired = TokenUtils.isTokenExpired(token);
    return isExpired === true || isExpired === null;
  }
}
