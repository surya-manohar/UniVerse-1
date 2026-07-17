import { Link } from 'react-router-dom'
import type { ProductResponse } from '@/types/product.types'

const categoryStyles: Record<string, string> = {
  Books: 'from-orange-400 to-amber-200',
  Electronics: 'from-sky-500 to-indigo-400',
  Dorm: 'from-emerald-500 to-teal-300',
  Fashion: 'from-pink-400 to-rose-300',
}

function ProductCard({ product }: { product: ProductResponse }) {
  const gradient = categoryStyles[product.categoryName ?? ''] ?? 'from-slate-500 to-slate-300'
  return (
    <Link to={`/products/${product.id}`} className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-emerald-500/70">
      <div className={`flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${gradient}`}>
        <span className="rounded-full bg-slate-950/20 px-4 py-2 text-sm font-semibold text-white/90">{product.categoryName ?? 'Item'}</span>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">{product.condition}</span>
          <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-400">{product.listingType === 'RENT' ? 'For rent' : 'For sale'}</span>
        </div>
        <h2 className="truncate font-semibold text-white group-hover:text-emerald-400">{product.title}</h2>
        <p className="mt-1 text-sm text-slate-400">Listed by {product.sellerName}</p>
        <p className="mt-3 text-lg font-bold text-white">₹{product.price.toLocaleString()}{product.listingType === 'RENT' && <span className="text-sm font-normal text-slate-400"> / day</span>}</p>
      </div>
    </Link>
  )
}

export default ProductCard
