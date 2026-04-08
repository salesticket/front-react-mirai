import React, { createContext, useContext, useState, useCallback } from "react";
import type { UserRole } from "@/data/mockData";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => AuthUser | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: () => null,
  logout: () => {},
});

// Demo credentials mapped to roles
const DEMO_USERS: Record<string, { password: string; user: AuthUser }> = {
  "admin@food.com": {
    password: "admin123",
    user: { id: "admin1", name: "Admin", email: "admin@food.com", role: "ADMIN" },
  },
  "seller@food.com": {
    password: "seller123",
    user: { id: "seller1", name: "Operador", email: "seller@food.com", role: "SELLER" },
  },
  "manager@food.com": {
    password: "manager123",
    user: { id: "manager1", name: "Gerente", email: "manager@food.com", role: "MANAGER" },
  },
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = sessionStorage.getItem("auth_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((email: string, password: string): AuthUser | null => {
    const entry = DEMO_USERS[email.toLowerCase()];
    if (!entry || entry.password !== password) return null;
    setUser(entry.user);
    sessionStorage.setItem("auth_user", JSON.stringify(entry.user));
    return entry.user;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem("auth_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
