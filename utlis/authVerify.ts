// utils/authVerify.ts
// Simple utility for authentication verification that should be used everywhere

export interface VerifyResponse {
    isValid: boolean;
    user?: {
      id: string;
      email: string;
      role: 'DOCTOR' | 'RECEPTION' | 'SUBSCRIBER';
      name?: string;
    };
    message?: string;
  }
  
  /**
   * Verify user authentication with the backend
   * This should be called before any action in the application
   */
  export async function verifyAuth(): Promise<VerifyResponse> {
    try {
      const response = await fetch('http://localhost:3000/api/v0/auth/verify', {
        method: 'GET',
        credentials: 'include', // Include cookies
        headers: {
          'Content-Type': 'application/json',
        },
      });
  
      if (response.ok) {
        const data = await response.json();
        return {
          isValid: true,
          user: data.user || null,
          message: data.message
        };
      } else {
        return {
          isValid: false,
          message: 'Authentication failed'
        };
      }
    } catch (error: any) {
      console.error('Auth verification error:', error);
      return {
        isValid: false,
        message: error.message || 'Network error during authentication'
      };
    }
  }
  
  /**
   * Wrapper function to execute actions only if user is authenticated
   * Use this for any action that requires authentication
   */
  export async function withAuthVerification<T>(
    action: () => Promise<T> | T,
    onUnauthorized?: () => void
  ): Promise<T | null> {
    const { isValid } = await verifyAuth();
    
    if (!isValid) {
      console.warn('Action blocked: User not authenticated');
      
      if (onUnauthorized) {
        onUnauthorized();
      } else {
        // Default behavior: redirect to login
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }
      return null;
    }
  
    return action();
  }
  
  /**
   * Check if user has specific role
   */
  export async function verifyUserRole(requiredRole: 'DOCTOR' | 'RECEPTION' | 'SUBSCRIBER'): Promise<boolean> {
    const { isValid, user } = await verifyAuth();
    
    if (!isValid || !user) {
      return false;
    }
  
    return user.role === requiredRole;
  }

  /**
   * Route protection based on role
   */
  export async function protectRoute(allowedRoles: Array<'DOCTOR' | 'RECEPTION' | 'SUBSCRIBER'>): Promise<boolean> {
    const { isValid, user } = await verifyAuth();
    
    if (!isValid || !user) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      return false;
    }

    if (!allowedRoles.includes(user.role)) {
      // Redirect based on role
      if (typeof window !== 'undefined') {
        if (user.role === 'SUBSCRIBER') {
          window.location.href = '/dashboard';
        } else {
          // DOCTOR and RECEPTION temporarily go to login
          window.location.href = '/login';
        }
      }
      return false;
    }

    return true;
  }
  
  /**
   * React hook for authentication verification
   */
  import { useState, useEffect } from 'react';
  
  export function useAuthVerify() {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const [user, setUser] = useState<VerifyResponse['user'] | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
  
    const checkAuth = async () => {
      setLoading(true);
      setError(null);
  
      const result = await verifyAuth();
      
      setIsAuthenticated(result.isValid);
      setUser(result.user || null);
      setError(result.isValid ? null : (result.message || 'Authentication failed'));
      setLoading(false);
  
      return result;
    };
  
    useEffect(() => {
      checkAuth();
    }, []);
  
    return {
      isAuthenticated,
      user,
      loading,
      error,
      refresh: checkAuth
    };
  }