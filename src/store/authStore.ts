// src/store/authStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { jwtDecode } from "jwt-decode";
import type { Tokens, User } from "@/types";

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  setTokens: (t: Tokens) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      setTokens: (tokens: Tokens) => {
        try {
          const payload = jwtDecode<any>(tokens.access);
          const user: User = {
            email: payload.email,
            first_name: payload.first_name,
            last_name: payload.last_name,
          };
          set({ accessToken: tokens.access, refreshToken: tokens.refresh, user });
        } catch {
          set({ accessToken: tokens.access, refreshToken: tokens.refresh, user: null });
        }
      },
      logout: () => set({ accessToken: null, refreshToken: null, user: null }),
    }),
    { name: "auth" }
  )
);