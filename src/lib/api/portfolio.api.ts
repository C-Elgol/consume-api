// src/lib/api/portfolio.api.ts
import api from "./axiosInstance";
import type { Portfolio } from "@/lib/types";

export async function fetchPortfolios(): Promise<Portfolio[]> {
  try {
    const { data } = await api.get<Portfolio[]>("/api/portfolio/portfolios/");
    return data;
  } catch (err: any) {
    console.error("Portfolio fetch failed:", err.response?.data || err.message);
    return [];
  }
}
