// src/lib/types.ts

export interface Portfolio {
  id: string;
  title: string;
  description: string;
  image: string | null;
  technologies: string[];
  project_url?: string | null;
  github_url?: string | null;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  image: string | null;
  read_time: string;
  created: string;
  category: string;
  author: string;
}

export interface RegisterData {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  address: string;
  password: string;
  password_confirm: string;
  has_accepted_terms: boolean;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface Tokens {
  access: string;
  refresh: string;
}

export interface User {
  email: string;
  first_name: string;
  last_name: string;
}
