export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthActionResult {
  ok: boolean;
  error?: string;
}
