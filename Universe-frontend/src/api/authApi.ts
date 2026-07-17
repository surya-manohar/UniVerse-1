import axiosClient from '@/api/axiosClient'
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '@/types/auth.types'

// Keep the frontend usable while the backend is unavailable. Set
// VITE_USE_MOCK_API=false in .env when the API server is ready.
const useMockApi = import.meta.env.VITE_USE_MOCK_API !== 'false'

export const authApi = {
  async register(payload: RegisterRequest): Promise<RegisterResponse> {
    if (useMockApi) {
      return {
        userId: crypto.randomUUID(),
        email: payload.email,
        message: 'Mock account created successfully',
      }
    }
    const { data } = await axiosClient.post<RegisterResponse>('/api/auth/register', payload)
    return data
  },

  async login(payload: LoginRequest): Promise<LoginResponse> {
    if (useMockApi) {
      return {
        token: `mock-token-${crypto.randomUUID()}`,
        email: payload.email,
      }
    }
    const { data } = await axiosClient.post<LoginResponse>('/api/auth/login', payload)
    return data
  },
}
