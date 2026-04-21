export type Role = "user" | "admin";

export type UserPublic = {
  id: number;
  email: string | null;
  phone: string | null;
  role: Role;
  created_at?: string;
};

export type TokenOut = {
  access_token: string;
  token_type: "bearer";
  user: UserPublic;
};

export type RegisterIn = {
  email: string | null;
  phone: string | null;
  password: string;
};

export type LoginIn = {
  login: string;
  password: string;
};

export type GoogleVerifyIn = {
  credential: string;
};