import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

export interface User {
  id: string;
  email: string;
  name: string;
  organization: string;
  plan: 'free' | 'pro' | 'enterprise';
  lastLogin?: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
  organization?: string;
}

export interface UpdateProfileData {
  name?: string;
  organization?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    tokens: null,
    isAuthenticated: false,
    isLoading: true,
    error: null
  });
  
  // Track if logout has occurred to prevent re-initialization
  const [hasLoggedOut, setHasLoggedOut] = useState(false);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      // Skip initialization if logout has occurred
      if (hasLoggedOut) {
        console.log('🔐 Skipping auth initialization - logout occurred');
        setAuthState(prev => ({ ...prev, isLoading: false }));
        return;
      }
      
      // Reset logout flag if we have tokens (user might have logged in elsewhere)
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');
      if (accessToken && refreshToken && hasLoggedOut) {
        console.log('🔐 Found tokens after logout, resetting logout flag');
        setHasLoggedOut(false);
      }
      
      console.log('🔐 Initializing auth state...');
      try {
        const accessToken = localStorage.getItem('accessToken');
        const refreshToken = localStorage.getItem('refreshToken');
        console.log('🔐 Found tokens in localStorage:', { accessToken: !!accessToken, refreshToken: !!refreshToken });
        
        if (accessToken && refreshToken) {
          // Verify token and get user info
          console.log('🔐 Verifying access token...');
          const response = await apiClient.verifyToken(accessToken);
          console.log('🔐 Token verification response:', response);
          
          // If verify fails, try again after a short delay
          if (!response.success || !response.data?.valid) {
            console.log('🔐 Initial verify failed, retrying after delay...');
            await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
            
            const retryResponse = await apiClient.verifyToken(accessToken);
            console.log('🔐 Retry verification response:', retryResponse);
            
            if (retryResponse.success && retryResponse.data?.valid) {
              console.log('🔐 Retry verify successful, using retry response...');
              const finalResponse = retryResponse;
              
              if (finalResponse.data.user) {
                console.log('🔐 Found user data in retry verify response:', finalResponse.data.user);
                
                // Map verify response user data to match login response structure
                const mappedUser = {
                  id: finalResponse.data.user.userId,
                  email: finalResponse.data.user.email,
                  name: finalResponse.data.user.name || finalResponse.data.user.email.split('@')[0],
                  organization: finalResponse.data.user.organization,
                  plan: finalResponse.data.user.plan,
                  lastLogin: new Date().toISOString(),
                  createdAt: new Date().toISOString()
                };
                
                const newAuthState = {
                  user: mappedUser,
                  tokens: { accessToken, refreshToken, expiresIn: '15m' },
                  isAuthenticated: true,
                  isLoading: false,
                  error: null
                };
                console.log('🔐 Setting authenticated state from retry:', newAuthState);
                setAuthState(newAuthState);
                
                // Force a re-render to ensure Overview page renders
                setTimeout(() => {
                  console.log('🔐 Forcing re-render after successful retry verification');
                  setAuthState(prev => ({ ...prev }));
                }, 100);
                
                // Additional force re-render
                setTimeout(() => {
                  console.log('🔐 Second force re-render after retry verification');
                  setAuthState(prev => ({ ...prev }));
                }, 500);
                return;
              }
            }
          }
          
          if (response.success && response.data.valid) {
            console.log('🔐 Token valid, using user data from verify response...');
            console.log('🔐 Verify response data:', response.data);
            
            // Use user data directly from verify response
            if (response.data.user) {
              console.log('🔐 Found user data in verify response:', response.data.user);
              
              // Map verify response user data to match login response structure
              const mappedUser = {
                id: response.data.user.userId,
                email: response.data.user.email,
                name: response.data.user.name || response.data.user.email.split('@')[0], // Fallback to email prefix
                organization: response.data.user.organization,
                plan: response.data.user.plan,
                lastLogin: new Date().toISOString(),
                createdAt: new Date().toISOString()
              };
              
              const newAuthState = {
                user: mappedUser,
                tokens: { accessToken, refreshToken, expiresIn: '15m' },
                isAuthenticated: true,
                isLoading: false,
                error: null
              };
              console.log('🔐 Setting authenticated state:', newAuthState);
              setAuthState(newAuthState);
              
              // Force a re-render to ensure Overview page renders
              setTimeout(() => {
                console.log('🔐 Forcing re-render after successful verification');
                setAuthState(prev => ({ ...prev }));
              }, 100);
              return;
            } else {
              console.log('🔐 No user data found in verify response');
            }
            
            // Fallback to getCurrentUser if user data not in verify response
            console.log('🔐 No user data in verify response, getting current user...');
            const userResponse = await apiClient.getCurrentUser();
            console.log('🔐 Get current user response:', userResponse);
            
            if (userResponse.success) {
              const newAuthState = {
                user: userResponse.data.user,
                tokens: { accessToken, refreshToken, expiresIn: '15m' },
                isAuthenticated: true,
                isLoading: false,
                error: null
              };
              console.log('🔐 Setting authenticated state:', newAuthState);
              setAuthState(newAuthState);
              
              // Force a re-render to ensure Overview page renders
              setTimeout(() => {
                console.log('🔐 Forcing re-render after successful getCurrentUser');
                setAuthState(prev => ({ ...prev }));
              }, 100);
              return;
            }
          }
          
          // Try to refresh token if access token is invalid
          console.log('🔐 Access token invalid, trying refresh...');
          const refreshResponse = await apiClient.refreshToken(refreshToken);
          console.log('🔐 Refresh token response:', refreshResponse);
          
          if (refreshResponse.success) {
            const newAccessToken = refreshResponse.data.tokens.accessToken;
            const newRefreshToken = refreshResponse.data.tokens.refreshToken;
            
            localStorage.setItem('accessToken', newAccessToken);
            localStorage.setItem('refreshToken', newRefreshToken);
            
            const userResponse = await apiClient.getCurrentUser();
            if (userResponse.success) {
              const newAuthState = {
                user: userResponse.data.user,
                tokens: { accessToken: newAccessToken, refreshToken: newRefreshToken, expiresIn: '15m' },
                isAuthenticated: true,
                isLoading: false,
                error: null
              };
              console.log('🔐 Setting refreshed authenticated state:', newAuthState);
              setAuthState(newAuthState);
              
              // Force a re-render to ensure Overview page renders
              setTimeout(() => {
                console.log('🔐 Forcing re-render after successful token refresh');
                setAuthState(prev => ({ ...prev }));
              }, 100);
              return;
            }
          }
        }
        
        // Clear invalid tokens
        console.log('🔐 No valid tokens found, clearing localStorage');
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        setAuthState(prev => ({ ...prev, isLoading: false }));
      } catch (error: any) {
        console.error('🔐 Auth initialization error:', error);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        setAuthState(prev => ({ ...prev, isLoading: false, error: error.message }));
      }
    };

    initializeAuth();
  }, [hasLoggedOut]);

  // Auto-refresh token before expiry
  useEffect(() => {
    if (!authState.isAuthenticated || !authState.tokens?.refreshToken) return;

    // Check token expiry and refresh if needed
    const checkAndRefreshToken = async () => {
      try {
        // Check if token is about to expire (within 2 minutes)
        const token = authState.tokens?.accessToken;
        if (!token) return;

        // Decode JWT to check expiry (without verification for client-side check)
        const payload = JSON.parse(atob(token.split('.')[1]));
        const now = Math.floor(Date.now() / 1000);
        const timeUntilExpiry = payload.exp - now;

        console.log('🔄 Token check - time until expiry:', timeUntilExpiry, 'seconds');

        // If token expires in less than 2 minutes, refresh it
        if (timeUntilExpiry < 120) {
          console.log('🔄 Token expires soon, refreshing...');
          const refreshResponse = await apiClient.refreshToken(authState.tokens!.refreshToken);
          
          if (refreshResponse.success) {
            const newAccessToken = refreshResponse.data.tokens.accessToken;
            const newRefreshToken = refreshResponse.data.tokens.refreshToken;
            
            localStorage.setItem('accessToken', newAccessToken);
            localStorage.setItem('refreshToken', newRefreshToken);
            
            setAuthState(prev => ({
              ...prev,
              tokens: { accessToken: newAccessToken, refreshToken: newRefreshToken, expiresIn: '15m' }
            }));
            
            console.log('🔄 Token refreshed successfully');
          } else {
            console.log('🔄 Token refresh failed, logging out');
            // Clear tokens and user data directly
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            setAuthState({
              user: null,
              tokens: null,
              isAuthenticated: false,
              isLoading: false,
              error: null
            });
          }
        }
      } catch (error) {
        console.error('🔄 Token check error:', error);
        // If there's an error checking the token, try to refresh anyway
        try {
          const refreshResponse = await apiClient.refreshToken(authState.tokens!.refreshToken);
          if (refreshResponse.success) {
            const newAccessToken = refreshResponse.data.tokens.accessToken;
            const newRefreshToken = refreshResponse.data.tokens.refreshToken;
            
            localStorage.setItem('accessToken', newAccessToken);
            localStorage.setItem('refreshToken', newRefreshToken);
            
            setAuthState(prev => ({
              ...prev,
              tokens: { accessToken: newAccessToken, refreshToken: newRefreshToken, expiresIn: '15m' }
            }));
          }
        } catch (refreshError) {
          console.error('🔄 Token refresh failed:', refreshError);
          // Clear tokens and user data directly
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          setAuthState({
            user: null,
            tokens: null,
            isAuthenticated: false,
            isLoading: false,
            error: null
          });
        }
      }
    };

    // Check immediately
    checkAndRefreshToken();

    // Set up interval to check every 5 minutes
    const refreshInterval = setInterval(checkAndRefreshToken, 5 * 60 * 1000);

    return () => clearInterval(refreshInterval);
  }, [authState.isAuthenticated, authState.tokens?.refreshToken]);

  const login = useCallback(async (credentials: LoginCredentials) => {
    console.log('🔐 Login attempt started', credentials);
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const response = await apiClient.login(credentials);
      console.log('🔐 Login response:', response);
      
      if (response.success) {
        const { user, tokens } = response.data;
        console.log('🔐 Login successful, storing tokens and updating state');
        
        // Store tokens in localStorage
        localStorage.setItem('accessToken', tokens.accessToken);
        localStorage.setItem('refreshToken', tokens.refreshToken);
        
        const newAuthState = {
          user,
          tokens,
          isAuthenticated: true,
          isLoading: false,
          error: null
        };
        
        console.log('🔐 New auth state:', newAuthState);
        setAuthState(newAuthState);
        
        // Reset logout flag on successful login
        setHasLoggedOut(false);
        
        // Force a re-render to ensure Overview page renders after login
        setTimeout(() => {
          console.log('🔐 Forcing re-render after successful login');
          setAuthState(prev => ({ ...prev }));
        }, 100);
        
        // Additional force re-render after a longer delay to ensure UI updates
        setTimeout(() => {
          console.log('🔐 Second force re-render after successful login');
          setAuthState(prev => ({ ...prev }));
        }, 500);
        
        // Trigger a manual authentication check after login
        setTimeout(async () => {
          console.log('🔐 Triggering manual auth check after login');
          try {
            const verifyResponse = await apiClient.verifyToken(tokens.accessToken);
            console.log('🔐 Manual verify after login:', verifyResponse);
            
            if (verifyResponse.success && verifyResponse.data?.valid && verifyResponse.data.user) {
              console.log('🔐 Manual verify successful, updating state...');
              const mappedUser = {
                id: verifyResponse.data.user.userId,
                email: verifyResponse.data.user.email,
                name: verifyResponse.data.user.name || verifyResponse.data.user.email.split('@')[0],
                organization: verifyResponse.data.user.organization,
                plan: verifyResponse.data.user.plan,
                lastLogin: new Date().toISOString(),
                createdAt: new Date().toISOString()
              };
              
              setAuthState({
                user: mappedUser,
                tokens: { accessToken: tokens.accessToken, refreshToken: tokens.refreshToken, expiresIn: '15m' },
                isAuthenticated: true,
                isLoading: false,
                error: null
              });
              
              // Force final re-render
              setTimeout(() => {
                console.log('🔐 Final force re-render after manual verify');
                setAuthState(prev => ({ ...prev }));
              }, 100);
            }
          } catch (error) {
            console.error('🔐 Manual verify error:', error);
          }
        }, 1000);
        
        return { success: true, user };
      } else {
        console.log('🔐 Login failed:', response.error);
        setAuthState(prev => ({ ...prev, isLoading: false, error: response.error || 'Login failed' }));
        return { success: false, error: response.error || 'Login failed' };
      }
    } catch (error: any) {
      console.error('🔐 Login error:', error);
      const errorMessage = error.message || 'Login failed';
      setAuthState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      return { success: false, error: errorMessage };
    }
  }, []);

  const register = useCallback(async (credentials: RegisterCredentials) => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const response = await apiClient.register(credentials);
      
      if (response.success) {
        const { user, tokens } = response.data;
        
        // Store tokens in localStorage
        localStorage.setItem('accessToken', tokens.accessToken);
        localStorage.setItem('refreshToken', tokens.refreshToken);
        
        setAuthState({
          user,
          tokens,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });
        
        return { success: true, user };
      } else {
        setAuthState(prev => ({ ...prev, isLoading: false, error: response.error || 'Registration failed' }));
        return { success: false, error: response.error || 'Registration failed' };
      }
    } catch (error: any) {
      const errorMessage = error.message || 'Registration failed';
      setAuthState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      return { success: false, error: errorMessage };
    }
  }, []);

  const logout = useCallback(async () => {
    console.log('🚪 Logout initiated');
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    try {
      if (authState.tokens?.refreshToken) {
        console.log('🚪 Calling logout API...');
        await apiClient.logout(authState.tokens.refreshToken);
        console.log('🚪 Logout API call completed');
      }
    } catch (error) {
      console.error('🚪 Logout API error:', error);
    } finally {
      // Clear tokens and user data
      console.log('🚪 Clearing localStorage and auth state...');
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      
      // Set logout flag to prevent re-initialization
      setHasLoggedOut(true);
      
      // Force a complete state reset
      setAuthState({
        user: null,
        tokens: null,
        isAuthenticated: false,
        isLoading: false,
        error: null
      });
      
      // Force a re-render by updating the state again after a brief delay
      setTimeout(() => {
        console.log('🚪 Forcing re-render after logout');
        setAuthState(prev => ({ ...prev }));
      }, 100);
      
      console.log('🚪 Logout completed, auth state cleared');
    }
  }, [authState.tokens?.refreshToken]);

  const updateProfile = useCallback(async (data: UpdateProfileData) => {
    if (!authState.isAuthenticated) {
      return { success: false, error: 'Not authenticated' };
    }
    
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const response = await apiClient.updateProfile(data);
      
      if (response.success) {
        setAuthState(prev => ({
          ...prev,
          user: response.data.user,
          isLoading: false,
          error: null
        }));
        
        return { success: true, user: response.data.user };
      } else {
        setAuthState(prev => ({ ...prev, isLoading: false, error: response.error || 'Profile update failed' }));
        return { success: false, error: response.error || 'Profile update failed' };
      }
    } catch (error: any) {
      const errorMessage = error.message || 'Profile update failed';
      setAuthState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      return { success: false, error: errorMessage };
    }
  }, [authState.isAuthenticated]);

  const changePassword = useCallback(async (data: ChangePasswordData) => {
    if (!authState.isAuthenticated) {
      return { success: false, error: 'Not authenticated' };
    }
    
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const response = await apiClient.changePassword(data);
      
      if (response.success) {
        setAuthState(prev => ({ ...prev, isLoading: false, error: null }));
        return { success: true };
      } else {
        setAuthState(prev => ({ ...prev, isLoading: false, error: response.error || 'Password change failed' }));
        return { success: false, error: response.error || 'Password change failed' };
      }
    } catch (error: any) {
      const errorMessage = error.message || 'Password change failed';
      setAuthState(prev => ({ ...prev, isLoading: false, error: errorMessage }));
      return { success: false, error: errorMessage };
    }
  }, [authState.isAuthenticated]);

  const refreshTokens = useCallback(async () => {
    if (!authState.tokens?.refreshToken) {
      return { success: false, error: 'No refresh token available' };
    }
    
    try {
      const response = await apiClient.refreshToken(authState.tokens.refreshToken);
      
      if (response.success) {
        const { tokens } = response.data;
        
        // Update stored tokens
        localStorage.setItem('accessToken', tokens.accessToken);
        localStorage.setItem('refreshToken', tokens.refreshToken);
        
        setAuthState(prev => ({
          ...prev,
          tokens: { ...tokens, expiresIn: '15m' }
        }));
        
        return { success: true, tokens };
      } else {
        // Refresh failed, clear auth state
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        setAuthState({
          user: null,
          tokens: null,
          isAuthenticated: false,
          isLoading: false,
          error: null
        });
        return { success: false, error: 'Token refresh failed' };
      }
    } catch (error: any) {
      // Clear auth state on error
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setAuthState({
        user: null,
        tokens: null,
        isAuthenticated: false,
        isLoading: false,
        error: null
      });
      return { success: false, error: error.message || 'Token refresh failed' };
    }
  }, [authState.tokens?.refreshToken]);

  const clearError = useCallback(() => {
    setAuthState(prev => ({ ...prev, error: null }));
  }, []);

  // Force reset authentication state (useful after logout)
  const forceResetAuth = useCallback(() => {
    console.log('🔄 Force resetting authentication state...');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    
    // Set logout flag to prevent re-initialization
    setHasLoggedOut(true);
    
    setAuthState({
      user: null,
      tokens: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    });
    console.log('🔄 Authentication state force reset completed');
  }, []);

  // Reset logout flag (useful for fresh login attempts)
  const resetLogoutFlag = useCallback(() => {
    console.log('🔄 Resetting logout flag...');
    setHasLoggedOut(false);
  }, []);

  // Force reinitialize auth state (useful after logout)
  const reinitializeAuth = useCallback(async () => {
    console.log('🔄 Reinitializing auth state...');
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');
      
      if (accessToken && refreshToken) {
        const response = await apiClient.verifyToken(accessToken);
        
        if (response.success && response.data.valid) {
          // Use user data directly from verify response
          if (response.data.user) {
            setAuthState({
              user: response.data.user,
              tokens: { accessToken, refreshToken, expiresIn: '15m' },
              isAuthenticated: true,
              isLoading: false,
              error: null
            });
            return;
          }
          
          // Fallback to getCurrentUser if user data not in verify response
          const userResponse = await apiClient.getCurrentUser();
          
          if (userResponse.success) {
            setAuthState({
              user: userResponse.data.user,
              tokens: { accessToken, refreshToken, expiresIn: '15m' },
              isAuthenticated: true,
              isLoading: false,
              error: null
            });
            return;
          }
        }
      }
      
      // Clear invalid tokens
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setAuthState({
        user: null,
        tokens: null,
        isAuthenticated: false,
        isLoading: false,
        error: null
      });
    } catch (error: any) {
      console.error('🔄 Reinitialize auth error:', error);
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setAuthState({
        user: null,
        tokens: null,
        isAuthenticated: false,
        isLoading: false,
        error: error.message
      });
    }
  }, []);

  return {
    ...authState,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    refreshTokens,
    clearError,
    reinitializeAuth,
    forceResetAuth,
    resetLogoutFlag
  };
}
