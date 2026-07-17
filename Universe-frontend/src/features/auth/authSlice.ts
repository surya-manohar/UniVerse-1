import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authApi } from '@/api/authApi'
import type { LoginRequest } from '@/types/auth.types'

interface AuthState {
  token: string | null
  email: string | null
  status: 'idle' | 'loading' | 'authenticated' | 'failed'
}

const initialState: AuthState = {
  token: null,
  email: null,
  status: 'idle',
}

export const login = createAsyncThunk('auth/login', async (payload: LoginRequest) => {
  return authApi.login(payload)
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null
      state.email = null
      state.status = 'idle'
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(login.fulfilled, (state, action) => {
        state.token = action.payload.token
        state.email = action.payload.email
        state.status = 'authenticated'
      })
      .addCase(login.rejected, (state) => {
        state.status = 'failed'
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer
