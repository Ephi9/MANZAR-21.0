import { AuthProvider } from '@refinedev/core';
import { logoutAction } from '@/features/auth/actions';

export const authProvider: AuthProvider = {
  login: async ({ redirectTo }) => {
    return {
      success: true,
      redirectTo: redirectTo || '/admin',
    };
  },

  logout: async () => {
    try {
      await logoutAction();
    } catch (err) {
      console.error('Refine logout error:', err);
    }
    return {
      success: true,
      redirectTo: '/login',
    };
  },

  check: async () => {
    try {
      const res = await fetch('/api/auth/session', { cache: 'no-store' });
      if (!res.ok) {
        return {
          authenticated: false,
          redirectTo: '/login',
          logout: true,
        };
      }
      const data = await res.json();
      if (data?.user && data.user.role === 'ADMIN') {
        return { authenticated: true };
      }
      return {
        authenticated: false,
        redirectTo: '/login',
        logout: true,
      };
    } catch {
      return {
        authenticated: false,
        redirectTo: '/login',
        logout: true,
      };
    }
  },

  onError: async (error) => {
    if (error?.statusCode === 401 || error?.status === 401) {
      return {
        logout: true,
        redirectTo: '/login',
        error,
      };
    }
    return { error };
  },

  getPermissions: async () => {
    try {
      const res = await fetch('/api/auth/session', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        return data?.user?.role || null;
      }
    } catch {
      // ignore
    }
    return null;
  },

  getIdentity: async () => {
    try {
      const res = await fetch('/api/auth/session', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data?.user) {
          return {
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
          };
        }
      }
    } catch {
      // ignore
    }
    return null;
  },
};
