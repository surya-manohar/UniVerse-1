import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { createLocalListing } from '@/features/marketplace/marketplaceSlice'
import type { ListingType, ProductCondition } from '@/types/product.types'

function CreateListingPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const email = useAppSelector((state) => state.auth.email) ?? 'student@universe.test'
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Books')
  const [listingType, setListingType] = useState<ListingType>('SELL')
  const [condition, setCondition] = useState<ProductCondition>('USED')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!title.trim() || !price || Number(price) <= 0) return

    dispatch(createLocalListing({
      title, price: Number(price), description, listingType, condition,
      categoryName: category, sellerName: email.split('@')[0],
    }))
    setSubmitted(true)
  }

  if (submitted) {
    return <div className="mx-auto max-w-xl px-5 py-20 text-center"><div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8"><p className="text-lg font-semibold text-emerald-400">Listing published locally</p><p className="mt-2 text-slate-300">It now appears in this browser's marketplace and will remain after a refresh.</p><button type="button" onClick={() => navigate('/marketplace')} className="mt-6 rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400">Browse marketplace</button></div></div>
  }

  return <div className="mx-auto max-w-2xl px-5 py-10 md:px-8"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">New listing</p><h1 className="mt-2 text-3xl font-bold">Sell or rent an item</h1><p className="mt-3 text-slate-400">Publish to your local marketplace demo. No server required.</p><form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6"><div><label className="mb-1 block text-sm font-medium text-slate-300">Title</label><input required value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Engineering Mathematics textbook" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-emerald-500" /></div><div className="grid gap-5 sm:grid-cols-2"><div><label className="mb-1 block text-sm font-medium text-slate-300">Price (₹)</label><input required min="1" type="number" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-emerald-500" /></div><div><label className="mb-1 block text-sm font-medium text-slate-300">Listing type</label><select value={listingType} onChange={(event) => setListingType(event.target.value as ListingType)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-emerald-500"><option value="SELL">For sale</option><option value="RENT">For rent</option></select></div></div><div className="grid gap-5 sm:grid-cols-2"><div><label className="mb-1 block text-sm font-medium text-slate-300">Category</label><select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-emerald-500"><option>Books</option><option>Electronics</option><option>Dorm</option><option>Fashion</option></select></div><div><label className="mb-1 block text-sm font-medium text-slate-300">Condition</label><select value={condition} onChange={(event) => setCondition(event.target.value as ProductCondition)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-emerald-500"><option value="USED">Used</option><option value="NEW">New</option></select></div></div><div><label className="mb-1 block text-sm font-medium text-slate-300">Description</label><textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={5} placeholder="Describe its condition, pickup details, and anything else buyers should know." className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 outline-none focus:border-emerald-500" /></div><button type="submit" className="w-full rounded-lg bg-emerald-500 px-4 py-3 font-semibold text-slate-950 hover:bg-emerald-400">Create listing</button></form></div>
}

export default CreateListingPage
