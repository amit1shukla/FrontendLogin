export interface AuthResponse {
  token: string;
  tokenType: string;
  expiresInSeconds: number;
  userId: number;
  username: string;
  email: string;
  role: string;
}

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  role: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}
