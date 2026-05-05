export interface User {
  id: string | number;
  name: string;
  email: string;
  role: string;
  password?: string;
  github_username?: string;
  wp_api_token?: string;
  avatar?: string;
}

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";
