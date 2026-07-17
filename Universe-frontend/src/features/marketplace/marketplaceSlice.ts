import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { mockProducts } from '@/data/mockProducts'
import type { CreateProductRequest, ProductResponse } from '@/types/product.types'

const STORAGE_KEY = 'universe-local-listings'

function readSavedProducts(): ProductResponse[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) as ProductResponse[] : []
  } catch {
    return []
  }
}

function persist(products: ProductResponse[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  } catch {
    // The in-memory listing still works if browser storage is unavailable.
  }
}

interface MarketplaceState {
  products: ProductResponse[]
}

interface CreateLocalListingPayload extends CreateProductRequest {
  sellerName: string
  categoryName: string
}

const marketplaceSlice = createSlice({
  name: 'marketplace',
  initialState: { products: [...readSavedProducts(), ...mockProducts] } as MarketplaceState,
  reducers: {
    createLocalListing: (state, action: PayloadAction<CreateLocalListingPayload>) => {
      const product: ProductResponse = {
        id: crypto.randomUUID(), title: action.payload.title.trim(), description: action.payload.description?.trim() || null,
        price: action.payload.price, condition: action.payload.condition, listingType: action.payload.listingType,
        status: 'ACTIVE', categoryName: action.payload.categoryName, sellerName: action.payload.sellerName,
        imageUrls: [], createdAt: new Date().toISOString(),
      }
      state.products.unshift(product)
      persist(state.products.filter((item) => !mockProducts.some((mock) => mock.id === item.id)))
    },
  },
})

export const { createLocalListing } = marketplaceSlice.actions
export default marketplaceSlice.reducer
