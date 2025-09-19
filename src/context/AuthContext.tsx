'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export interface CustomUser {
  id: string
  fullName?: string
  email?: string
  createdAt?: number
  referralCode?: string
}

interface AuthContextType {
  user: CustomUser | null
  isAdmin: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, fullName: string) => Promise<void>
  updateUserProfile: (profileData: Partial<CustomUser>) => Promise<void>
  logout: () => void
  generateReferralCode: () => Promise<string | null>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  loading: true,
  login: async () => {},
  signUp: async () => {},
  updateUserProfile: async () => {},
  logout: () => {},
  generateReferralCode: async () => null,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const initializeStoresForUser = (userId: string) => {
    // Initialize any necessary user-specific data here
    console.log('Initializing user data for:', userId);
  };

  const clearAllStores = () => {
    // Clear any user-specific data here
    console.log('Clearing user data');
  }

  useEffect(() => {
    // Check for existing session
    const checkAuth = () => {
      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        setUser(user);
        initializeStoresForUser(user.id);
      }
      setLoading(false);
    };
    
    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Login failed');
      }
      
      const userData = result.data.user;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      initializeStoresForUser(userData.id);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }

  const signUp = async (email: string, password: string, fullName: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, fullName })
      });
      
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Signup failed');
      }
      
      const userData = result.data.user;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      initializeStoresForUser(userData.id);
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }

  const updateUserProfile = async (profileData: Partial<CustomUser>) => {
    if (!user) return;
    
    try {
      const updatedUser = { ...user, ...profileData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (error) {
      console.error('Profile update error:', error);
      throw error;
    }
  };

  const generateReferralCode = async (): Promise<string | null> => {
    if (!user) return null;
    
    // Simple referral code generation (you can enhance this)
    const referralCode = `REF-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
    await updateUserProfile({ referralCode });
    return referralCode;
  };

  const logout = async () => {
    try {
      localStorage.removeItem('user');
      setUser(null);
      clearAllStores();
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  // Check if user is admin (you can modify this logic based on your admin check)
  useEffect(() => {
    if (user) {
      // Example: Check if user's email is in the admin list
      const adminEmails = ['admin@example.com']; // Add your admin emails here
      const isUserAdmin = user.email ? adminEmails.includes(user.email) : false;
      setIsAdmin(isUserAdmin);
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        login,
        signUp,
        updateUserProfile,
        logout,
        generateReferralCode,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext);
