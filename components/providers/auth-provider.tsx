"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { User, AuthStatus } from "@/lib/auth";

interface AuthContextType {
  user: User | null;
  status: AuthStatus;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Mock check for existing session
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      // eslint-disable-next-line
      setUser(JSON.parse(storedUser));
      setStatus("authenticated");
    } else {
      setStatus("unauthenticated");
    }
  }, []);

  const login = async (email: string, password: string) => {
    setStatus("loading");
    
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Fetch users from data.json
      const response = await fetch("/data.json");
      const data = await response.json();
      const users: User[] = data.users;

      // Find user with matching credentials
      const foundUser = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (foundUser) {
        // Remove password before storing in state/localStorage for security
        const { password: _, ...userWithoutPassword } = foundUser;
        
        localStorage.setItem("user", JSON.stringify(userWithoutPassword));
        setUser(userWithoutPassword as User);
        setStatus("authenticated");
        router.push("/dashboard");
      } else {
        setStatus("unauthenticated");
        throw new Error("Invalid email or password");
      }
    } catch (error) {
      setStatus("unauthenticated");
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setStatus("unauthenticated");
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, status, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
