import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  registeredAt: string;
}

interface AuthContextType {
  user: User | null;
  login: (phone: string, password: string) => Promise<boolean>;
  register: (fullName: string, phone: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('tabibi_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (phone: string, password: string): Promise<boolean> => {
    // Mock login - check localStorage for registered users
    const registeredUsers = JSON.parse(localStorage.getItem('tabibi_registered_users') || '[]');
    const foundUser = registeredUsers.find((u: any) => u.phone === phone && u.password === password);
    
    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('tabibi_user', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const register = async (fullName: string, phone: string, email: string, password: string): Promise<boolean> => {
    // Validate Syrian phone number
    const syrianPhoneRegex = /^(\+963|00963|09)\d{8,9}$/;
    if (!syrianPhoneRegex.test(phone)) {
      return false;
    }

    // Check if user already exists
    const registeredUsers = JSON.parse(localStorage.getItem('tabibi_registered_users') || '[]');
    const userExists = registeredUsers.find((u: any) => u.phone === phone);
    
    if (userExists) {
      return false;
    }

    // Create new user
    const newUser: User & { password: string } = {
      id: `user_${Date.now()}`,
      fullName,
      phone,
      email: email || undefined,
      registeredAt: new Date().toISOString(),
      password
    };

    registeredUsers.push(newUser);
    localStorage.setItem('tabibi_registered_users', JSON.stringify(registeredUsers));

    // Auto login
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('tabibi_user', JSON.stringify(userWithoutPassword));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tabibi_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
