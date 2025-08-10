import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { cartCount } = useCart()

  const linkClass = ({ isActive }) =>
    `px-2 py-1 rounded hover:text-black ${isActive ? 'text-black font-medium' : 'text-gray-700'}`

  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold">IronWorks</Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/catalog" className={linkClass}>Catalog</NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
            <span className="ml-1 inline-flex min-w-6 items-center justify-center rounded-full bg-blue-600 px-2 text-xs font-semibold text-white">
              {cartCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}