import { Link, useParams } from 'react-router-dom'
import { useAppSelector } from '@/app/hooks'

function ProductDetailPage() {
  const { productId } = useParams()
  const product = useAppSelector((state) => state.marketplace.products.find((item) => item.id === productId))
  if (!product) return <div className="mx-auto max-w-7xl px-5 py-16 text-center"><h1 className="text-2xl font-bold">Listing not found</h1><Link to="/marketplace" className="mt-4 inline-block text-emerald-400 hover:underline">Back to marketplace</Link></div>
  return <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-2 md:px-8"><div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-sky-500"><span className="rounded-full bg-slate-950/20 px-5 py-3 font-semibold">{product.categoryName ?? 'Item'}</span></div><section><Link to="/marketplace" className="text-sm text-emerald-400 hover:underline">← Marketplace</Link><div className="mt-5 flex items-center gap-2 text-sm"><span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">{product.condition}</span><span className="rounded-full bg-emerald-400/10 px-3 py-1 text-emerald-400">{product.listingType === 'RENT' ? 'For rent' : 'For sale'}</span></div><h1 className="mt-4 text-3xl font-bold">{product.title}</h1><p className="mt-4 text-lg leading-8 text-slate-300">{product.description}</p><p className="mt-7 text-3xl font-bold">₹{product.price.toLocaleString()}{product.listingType === 'RENT' && <span className="text-base font-normal text-slate-400"> / day</span>}</p><div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-5"><p className="text-sm text-slate-400">Seller</p><p className="mt-1 font-semibold">{product.sellerName}</p><button type="button" className="mt-5 w-full rounded-lg bg-emerald-500 px-4 py-3 font-semibold text-slate-950 hover:bg-emerald-400">Contact seller</button><p className="mt-3 text-center text-xs text-slate-500">Messaging will be connected when the backend is available.</p></div></section></div>
}

export default ProductDetailPage
