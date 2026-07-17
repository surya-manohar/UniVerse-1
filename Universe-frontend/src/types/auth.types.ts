// Matches: POST /api/auth/register, POST /api/auth/login

export interface RegisterRequest {
  fullName: string
  email: string
  password: string
  universityName?: string
}

export interface RegisterResponse {
  userId: string
  email: string
  message: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  email: string
}