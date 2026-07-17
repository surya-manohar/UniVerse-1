// Matches: /api/products endpoints (Marketplace, Phase 7)

export type ProductCondition = 'NEW' | 'USED'
export type ListingType = 'SELL' | 'RENT'
export type ProductStatus = 'ACTIVE' | 'DELETED'

export interface ProductResponse {
  id: string
  title: string
  description: string | null
  price: number
  condition: ProductCondition
  listingType: ListingType
  status: ProductStatus
  categoryName: string | null
  sellerName: string
  imageUrls: string[]
  createdAt: string // ISO 8601
}

export interface CreateProductRequest {
  title: string
  description?: string
  price: number
  condition: ProductCondition
  listingType: ListingType
  categoryId?: string
}

export interface ProductQueryParams {
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  keyword?: string
  page?: number
  size?: number
  sortBy?: string
  direction?: 'asc' | 'desc'
}

// Spring's Page<T> wrapper shape
export interface PageResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  last: boolean
  first: boolean
}