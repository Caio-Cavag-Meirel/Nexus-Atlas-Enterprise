import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type UserRole = "admin" | "personal_trainer" | "student";

export type User = {
  email: string;
  plan: string;
  name: string;
  role: UserRole;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
};

const CREDENTIALS: { email: string; password: string; user: User }[] = [
  {
    email: "admin@nexus.atlas221177",
    password: "admin221177",
    user: { email: "admin@nexus.atlas221177", plan: "Vitalício Nexus Atlas", name: "Admin Master", role: "admin" },
  },
  {
    email: "Admin@nexus.fit",
    password: "admin221177",
    user: { email: "Admin@nexus.fit", plan: "Vitalício Nexus Atlas", name: "Admin", role: "admin" },
  },
  {
    email: "personal@nexus.fit",
    password: "nexus2024",
    user: { email: "personal@nexus.fit", plan: "Pro Anual", name: "Personal Demo", role: "personal_trainer" },
  },
  {
    email: "aluno@nexus.fit",
    password: "nexus2024",
    user: { email: "aluno@nexus.fit", plan: "Free", name: "Aluno Demo", role: "student" },
  },
];

const STORAGE_KEY = "@nexus_auth_v2";

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => ({ success: false }),
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((val) => {
      if (val) setUser(JSON.parse(val));
      setLoading(false);
    });
  }, []);

  const login = async (email: string, password: string) => {
    const match = CREDENTIALS.find(
      (c) =>
        c.email.toLowerCase() === email.trim().toLowerCase() &&
        c.password === password
    );
    if (match) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(match.user));
      setUser(match.user);
      return { success: true };
    }
    return { success: false, error: "Credenciais inválidas." };
  };

  const logout = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
