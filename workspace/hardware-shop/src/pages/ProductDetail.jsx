import { useParams } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { useMemo, useState } from 'react'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)

  const product = useMemo(() => products.find((p) => p.id === id), [id])

  if (!product) {
    return <div className="mx-auto max-w-4xl px-4 py-8">Product not found.</div>
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <div className="grid gap-8 md:grid-cols-2">
        <img src={product.image} alt={product.name} className="h-72 w-full rounded-lg object-cover" />
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <div className="mt-2 capitalize text-gray-500">{product.category}</div>
          <div className="mt-4 text-2xl font-semibold">${product.price.toFixed(2)}</div>
          <p className="mt-4 text-gray-700">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(parseInt(e.target.value || '1', 10))}
              className="w-20 rounded border px-3 py-2"
            />
            <button
              onClick={() => addToCart(product, qty)}
              className="rounded bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}