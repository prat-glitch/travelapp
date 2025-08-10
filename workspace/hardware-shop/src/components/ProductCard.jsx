import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="flex flex-col rounded-lg border bg-white shadow-sm">
      <Link to={`/product/${product.id}`} className="block">
        <img
          src={product.image}
          alt={product.name}
          className="h-40 w-full rounded-t-lg object-cover"
          loading="lazy"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link to={`/product/${product.id}`} className="text-lg font-medium hover:underline">
          {product.name}
        </Link>
        <div className="mt-1 text-sm text-gray-500 capitalize">{product.category}</div>
        <div className="mt-auto flex items-center justify-between">
          <div className="text-lg font-semibold">${product.price.toFixed(2)}</div>
          <button
            onClick={() => addToCart(product, 1)}
            className="inline-flex items-center rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}