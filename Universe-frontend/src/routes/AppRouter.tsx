import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'
import LoginPage from '@/features/auth/LoginPage'
import RegisterPage from '@/features/auth/RegisterPage'
import LandingPage from '@/features/landing/LandingPage'
import ProductDetailPage from '@/features/marketplace/ProductDetailPage'
import ProductListPage from '@/features/marketplace/ProductListPage'
import CreateListingPage from '@/features/marketplace/CreateListingPage'
import DashboardPage from '@/features/dashboard/DashboardPage'
import ProfilePage from '@/features/profile/ProfilePage'
import ProtectedRoute from '@/routes/ProtectedRoute'

function AppRouter() {
  return <BrowserRouter><Routes><Route path="/" element={<LandingPage />} /><Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} /><Route element={<AppLayout />}><Route path="/marketplace" element={<ProductListPage />} /><Route path="/products/:productId" element={<ProductDetailPage />} /><Route element={<ProtectedRoute />}><Route path="/dashboard" element={<DashboardPage />} /><Route path="/sell" element={<CreateListingPage />} /><Route path="/profile" element={<ProfilePage />} /></Route></Route><Route path="*" element={<LandingPage />} /></Routes></BrowserRouter>
}

export default AppRouter
