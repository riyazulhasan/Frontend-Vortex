"use client"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TokenUtils } from '@/lib/token-utils';
import { useAuthContext } from '@/contexts/auth-context';
import { VortexLogo } from '@/components/ui/vortex-logo';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirectTo?: string;
  checkTokenOnMount?: boolean;
  checkTokenInterval?: number; // in milliseconds
}

export function ProtectedRoute({ 
  children, 
  fallback,
  redirectTo = '/auth',
  checkTokenOnMount = true,
  checkTokenInterval = 30000 // Check every 30 seconds
}: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, isLoading, logout, forceResetAuth } = useAuthContext();
  const [isTokenValid, setIsTokenValid] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  // Check token validity
  const checkTokenValidity = async () => {
    if (isChecking) return;
    
    setIsChecking(true);
    
    try {
      const accessToken = TokenUtils.getAccessToken();
      
      if (!accessToken) {
        console.log('🔐 No access token found, redirecting to login');
        setIsTokenValid(false);
        return;
      }

      const tokenInfo = TokenUtils.getTokenInfo(accessToken);
      console.log('🔐 Token check:', tokenInfo);

      if (!tokenInfo.isValid) {
        console.log('🔐 Token is invalid or expired, redirecting to login');
        setIsTokenValid(false);
        
        // Clear tokens and logout
        TokenUtils.clearTokens();
        logout();
        forceResetAuth();
        
        // Redirect to login page
        setTimeout(() => {
          router.push(redirectTo);
        }, 100);
        
        return;
      }

      if (tokenInfo.isExpiringSoon) {
        console.log('🔐 Token is expiring soon, attempting refresh...');
        
        // Try to refresh the token
        const refreshToken = TokenUtils.getRefreshToken();
        if (refreshToken) {
          try {
            const response = await fetch('/api/auth/refresh', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ refreshToken }),
            });

            if (response.ok) {
              const data = await response.json();
              if (data.success && data.tokens) {
                TokenUtils.storeTokens(data.tokens.accessToken, data.tokens.refreshToken);
                console.log('🔐 Token refreshed successfully');
                setIsTokenValid(true);
                return;
              }
            }
          } catch (error) {
            console.error('🔐 Token refresh failed:', error);
          }
        }
        
        // If refresh failed, redirect to login
        console.log('🔐 Token refresh failed, redirecting to login');
        setIsTokenValid(false);
        TokenUtils.clearTokens();
        logout();
        forceResetAuth();
        
        setTimeout(() => {
          router.push(redirectTo);
        }, 100);
        
        return;
      }

      setIsTokenValid(true);
    } catch (error) {
      console.error('🔐 Token validation error:', error);
      setIsTokenValid(false);
    } finally {
      setIsChecking(false);
    }
  };

  // Check token on mount
  useEffect(() => {
    if (checkTokenOnMount && isAuthenticated && !isLoading) {
      checkTokenValidity();
    }
  }, [isAuthenticated, isLoading, checkTokenOnMount]);

  // Set up periodic token checking
  useEffect(() => {
    if (!isAuthenticated || isLoading || !checkTokenInterval) return;

    const interval = setInterval(() => {
      checkTokenValidity();
    }, checkTokenInterval);

    return () => clearInterval(interval);
  }, [isAuthenticated, isLoading, checkTokenInterval]);

  // Handle authentication state changes
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setIsTokenValid(false);
      router.push(redirectTo);
    }
  }, [isAuthenticated, isLoading, router, redirectTo]);

  // Show loading state
  if (isLoading || isChecking) {
    return fallback || (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center space-y-6">
          <VortexLogo size="xl" showSubtitle={true} className="mx-auto animate-pulse" />
          <div className="space-y-2">
            <p className="text-slate-300 font-medium tracking-wide">
              {isChecking ? 'Validating authentication...' : 'Loading...'}
            </p>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show unauthorized state
  if (!isAuthenticated || isTokenValid === false) {
    return fallback || (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center space-y-6">
          <VortexLogo size="xl" showSubtitle={true} className="mx-auto" />
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-white">Authentication Required</h1>
            <p className="text-slate-300 max-w-md mx-auto">
              Your session has expired or you need to log in to access this page.
            </p>
            <button
              onClick={() => router.push(redirectTo)}
              className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show children if authenticated and token is valid
  if (isAuthenticated && isTokenValid === true) {
    return <>{children}</>;
  }

  // Default loading state
  return fallback || (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="text-center space-y-6">
        <VortexLogo size="xl" showSubtitle={true} className="mx-auto animate-pulse" />
        <p className="text-slate-300 font-medium tracking-wide">Loading...</p>
      </div>
    </div>
  );
}

// Hook for checking token validity
export function useTokenValidation() {
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkToken = async () => {
    if (isChecking) return;
    
    setIsChecking(true);
    
    try {
      const accessToken = TokenUtils.getAccessToken();
      const isValidToken = TokenUtils.isTokenValid(accessToken || '');
      setIsValid(isValidToken);
    } catch (error) {
      console.error('Token validation error:', error);
      setIsValid(false);
    } finally {
      setIsChecking(false);
    }
  };

  return {
    isValid,
    isChecking,
    checkToken
  };
}
