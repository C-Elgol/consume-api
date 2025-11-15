// lib/api.ts
import axios from "axios";
import { useAuthStore } from "@/store/authStore";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

/* ---------- AUTH ---------- */
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const orig = error.config;
    if (error.response?.status === 401 && !orig._retry) {
      orig._retry = true;
      const refresh = useAuthStore.getState().refreshToken;
      if (refresh) {
        try {
          const { data } = await axios.post(`${API_BASE}/api/auth/token/refresh/`, { refresh });
          useAuthStore.getState().setTokens(data);
          orig.headers.Authorization = `Bearer ${data.access}`;
          return api(orig);
        } catch {
          useAuthStore.getState().logout();
        }
      }
    }
    return Promise.reject(error);
  }
);

/* ---------- PORTFOLIO ---------- */
export interface Portfolio {
  id: string;
  title: string;
  description: string;
  image: string | null;
  technologies: string[];
  project_url?: string | null;
  github_url?: string | null;
}

export async function fetchPortfolios(): Promise<Portfolio[]> {
  try {
    const { data } = await api.get<Portfolio[]>("/api/portfolio/portfolios/");
    console.log("Fetched portfolios:", data);
    return data;
  } catch (error: any) {
    console.error("Fetch error:", error.response?.data || error.message);
    return [];
  }
}

/* ---------- Blog ---------- */
export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  image: string | null;
  image_url?: string | null;
  status: string;
  author: string;
  category: string;
  read_time: string;
  created: string;
  modified: string;
}

// ---------- BLOG FETCH ----------
export async function fetchBlogs(): Promise<Blog[]> {
  try {
    const { data } = await api.get<Blog[]>("/api/core/blog/");
    console.log("Fetched blogs:", data);
    return data;
  } catch (error: any) {
    console.error("Fetch error:", error.response?.data || error.message);
    return [];
  }
}

export default api;