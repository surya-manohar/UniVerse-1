import type { ProductResponse } from '@/types/product.types'

export const mockProducts: ProductResponse[] = [
  { id: 'calculus-textbook', title: 'Calculus: Early Transcendentals', description: 'Clean copy with a few highlighted pages. Great for first-year engineering.', price: 650, condition: 'USED', listingType: 'SELL', status: 'ACTIVE', categoryName: 'Books', sellerName: 'Ananya R.', imageUrls: [], createdAt: '2026-07-14T10:30:00Z' },
  { id: 'scientific-calculator', title: 'Casio Scientific Calculator', description: 'Works perfectly. Includes protective case.', price: 500, condition: 'USED', listingType: 'SELL', status: 'ACTIVE', categoryName: 'Electronics', sellerName: 'Rahul K.', imageUrls: [], createdAt: '2026-07-13T09:15:00Z' },
  { id: 'study-lamp', title: 'Adjustable LED Study Lamp', description: 'Three brightness levels and USB charging port.', price: 800, condition: 'NEW', listingType: 'SELL', status: 'ACTIVE', categoryName: 'Dorm', sellerName: 'Meera S.', imageUrls: [], createdAt: '2026-07-11T13:45:00Z' },
  { id: 'lab-coat', title: 'White Lab Coat, Size M', description: 'Only worn for one semester. Washed and ready to use.', price: 300, condition: 'USED', listingType: 'SELL', status: 'ACTIVE', categoryName: 'Fashion', sellerName: 'Vikram P.', imageUrls: [], createdAt: '2026-07-10T08:20:00Z' },
  { id: 'camera-rental', title: 'DSLR Camera for Daily Rent', description: 'Ideal for campus events and photography projects.', price: 400, condition: 'USED', listingType: 'RENT', status: 'ACTIVE', categoryName: 'Electronics', sellerName: 'Karan M.', imageUrls: [], createdAt: '2026-07-09T16:00:00Z' },
  { id: 'desk-chair', title: 'Ergonomic Desk Chair', description: 'Comfortable chair in excellent condition. Pickup from hostel.', price: 1200, condition: 'USED', listingType: 'SELL', status: 'ACTIVE', categoryName: 'Dorm', sellerName: 'Priya D.', imageUrls: [], createdAt: '2026-07-08T11:10:00Z' },
]

export const marketplaceCategories = ['All', 'Books', 'Electronics', 'Dorm', 'Fashion']
