import { configureStore } from '@reduxjs/toolkit'
import { setTokenGetter, setUnauthorizedHandler } from '@/api/axiosClient'
import authReducer, { logout } from '@/features/auth/authSlice'
import marketplaceReducer from '@/features/marketplace/marketplaceSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    marketplace: marketplaceReducer,
  },
})

setTokenGetter(() => store.getState().auth.token)
setUnauthorizedHandler(() => {
  store.dispatch(logout())
  window.location.assign('/login')
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
