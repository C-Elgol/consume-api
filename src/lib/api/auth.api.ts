// src/lib/api/auth.api.ts
import api from "./axiosInstance";
import type { RegisterData, LoginData } from "@/lib/types";

export const authApi = {
  login: (payload: LoginData) =>
    api.post("/api/core/login/", payload),

  register: (payload: RegisterData) =>
    api.post("/api/auth/register/", payload),
};
