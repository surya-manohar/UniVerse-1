import { Link, useLocation } from 'react-router-dom'
import { useAppSelector } from '@/app/hooks'

function DashboardPage() {
  const location = useLocation()
  const email = useAppSelector((state) => state.auth.email)
  const name = email?.split('@')[0] || 'Student'
  const recentListings = useAppSelector((state) => state.marketplace.products.slice(0, 3))

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <section className="rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/15 to-sky-500/10 p-7 md:p-10">
        {location.state?.welcomeMessage && <div className="mb-5 rounded-lg border border-emerald-500/30 bg-white/70 px-4 py-3 text-sm font-semibold text-emerald-400">{location.state.welcomeMessage}</div>}
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">Your dashboard</p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">Welcome back, {name}.</h1>
        <p className="mt-3 max-w-2xl text-slate-300">This is your testing dashboard. Your mock login is active and the marketplace is ready to explore.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Link to="/marketplace" className="rounded-lg bg-emerald-500 px-4 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400">Explore marketplace</Link><Link to="/sell" className="rounded-lg border border-slate-600 px-4 py-2.5 font-semibold text-white hover:border-slate-400">Create a listing</Link></div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {[['0', 'My active listings'], ['0', 'Saved items'], ['0', 'Messages']].map(([value, label]) => <div key={label} className="rounded-xl border border-slate-800 bg-slate-900 p-5"><p className="text-3xl font-bold text-white">{value}</p><p className="mt-1 text-sm text-slate-400">{label}</p></div>)}
      </section>

      <section className="mt-10"><div className="flex items-end justify-between"><div><h2 className="text-xl font-bold">Recent campus listings</h2><p className="mt-1 text-sm text-slate-400">Sample data for frontend testing</p></div><Link to="/marketplace" className="text-sm font-medium text-emerald-400 hover:underline">View all</Link></div><div className="mt-4 grid gap-4 md:grid-cols-3">{recentListings.map((product) => <Link key={product.id} to={`/products/${product.id}`} className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-emerald-500/70"><p className="text-sm text-slate-400">{product.categoryName}</p><h3 className="mt-1 truncate font-semibold">{product.title}</h3><p className="mt-3 font-bold text-emerald-400">₹{product.price.toLocaleString()}</p></Link>)}</div></section>
    </div>
  )
}

export default DashboardPage
