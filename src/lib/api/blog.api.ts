// src/lib/api/blog.api.ts
import api from "./axiosInstance";
import type { Blog } from "@/lib/types";

export async function fetchBlogs(): Promise<Blog[]> {
  try {
    const { data } = await api.get<Blog[]>("/api/core/blog/");
    return data;
  } catch (err: any) {
    console.error("Blog fetch failed:", err.response?.data || err.message);
    return [];
  }
}
