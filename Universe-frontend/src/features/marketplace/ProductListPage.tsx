import { useMemo, useState } from 'react'
import { marketplaceCategories } from '@/data/mockProducts'
import ProductCard from '@/features/marketplace/ProductCard'
import { useAppSelector } from '@/app/hooks'

function ProductListPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [listingType, setListingType] = useState('All')
  const allProducts = useAppSelector((state) => state.marketplace.products)

  const products = useMemo(() => allProducts.filter((product) => {
    const matchesQuery = product.title.toLowerCase().includes(query.trim().toLowerCase())
    const matchesCategory = category === 'All' || product.categoryName === category
    const matchesType = listingType === 'All' || product.listingType === listingType
    return matchesQuery && matchesCategory && matchesType
  }), [allProducts, category, listingType, query])

  return (
    <div className="dashboard-tint mx-auto max-w-7xl rounded-3xl px-5 py-10 md:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Campus marketplace</p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">Find what you need.</h1>
        <p className="mt-3 text-slate-400">Browse student listings. These are sample listings while the backend is offline.</p>
      </div>

      <div className="mt-8 grid gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4 md:grid-cols-[1fr_auto]">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search books, electronics, dorm items..." className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white outline-none placeholder:text-slate-500 focus:border-emerald-500" />
        <select value={listingType} onChange={(event) => setListingType(event.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-500">
          <option value="All">Buy or rent</option><option value="SELL">For sale</option><option value="RENT">For rent</option>
        </select>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {marketplaceCategories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm transition ${category === item ? 'bg-emerald-500 font-semibold text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}>{item}</button>)}
      </div>

      <p className="mt-8 text-sm text-slate-400">{products.length} listing{products.length === 1 ? '' : 's'} found</p>
      {products.length ? <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="mt-4 rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">No listings match those filters.</div>}
    </div>
  )
}

export default ProductListPage
