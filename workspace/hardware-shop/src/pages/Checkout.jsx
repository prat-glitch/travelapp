import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout() {
  const { clearCart, cartTotal } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', address: '' })

  function onSubmit(e) {
    e.preventDefault()
    clearCart()
    alert('Order placed! (demo)')
    navigate('/')
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-8">
      <h2 className="text-2xl font-semibold">Checkout</h2>
      <p className="mt-2 text-gray-600">Total due: <span className="font-semibold">${cartTotal.toFixed(2)}</span></p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm text-gray-600">Full name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="Alex Builder"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="alex@example.com"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Shipping address</label>
          <textarea
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="123 Main St, Springfield"
            rows={4}
          />
        </div>
        <button type="submit" className="w-full rounded bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700">Place order</button>
      </form>
    </section>
  )
}