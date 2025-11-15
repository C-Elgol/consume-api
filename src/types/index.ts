// src/types/index.ts
export type Credentials = { email: string; password: string };

export type RegisterData = {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  address: string;
  password: string;
  password_confirm: string;
  has_accepted_terms: boolean;
};

export type Tokens = { access: string; refresh: string };

export type User = {
  id?: string;
  email: string;
  first_name?: string;
  last_name?: string;
};