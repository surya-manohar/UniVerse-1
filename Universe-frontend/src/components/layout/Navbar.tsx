import { Link, NavLink } from 'react-router-dom'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `transition-colors ${isActive ? 'text-emerald-400' : 'text-slate-300 hover:text-white'}`

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="text-2xl font-bold text-emerald-400">UniVerse</Link>
        <div className="flex items-center gap-4 text-sm font-medium md:gap-7">
          <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/marketplace" className={linkClass}>Marketplace</NavLink>
          <NavLink to="/profile" className={linkClass}>Profile</NavLink>
          <NavLink to="/sell" className="rounded-lg bg-emerald-500 px-3 py-2 text-slate-950 transition-colors hover:bg-emerald-400">Sell an item</NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
