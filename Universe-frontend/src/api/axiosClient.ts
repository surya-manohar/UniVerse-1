import axios, { type InternalAxiosRequestConfig } from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// --- Token access without circular import with the Redux store ---
// authSlice.ts will call setTokenGetter(() => store.getState().auth.token)
// once the store exists. Until then this defaults to null (no token attached).
let getToken: () => string | null = () => null

export function setTokenGetter(fn: () => string | null) {
  getToken = fn
}

// --- Redirect-to-login hook, same pattern, wired up once router/store exist ---
let onUnauthorized: () => void = () => {
  window.location.href = '/login'
}

export function setUnauthorizedHandler(fn: () => void) {
  onUnauthorized = fn
}

axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      onUnauthorized()
    }
    return Promise.reject(error)
  }
)

export default axiosClient