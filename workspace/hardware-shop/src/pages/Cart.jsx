import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart()

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h2 className="text-2xl font-semibold">Cart</h2>

      {cartItems.length === 0 ? (
        <div className="mt-6 rounded border p-6 text-gray-600">Your cart is empty.</div>
      ) : (
        <div className="mt-6 grid gap-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded border p-4">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="h-16 w-16 rounded object-cover" />
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-500">${item.price.toFixed(2)} each</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value || '1', 10))}
                  className="w-20 rounded border px-2 py-1"
                />
                <div className="w-24 text-right font-semibold">${(item.qty * item.price).toFixed(2)}</div>
                <button onClick={() => removeFromCart(item.id)} className="rounded border px-3 py-1 hover:bg-gray-50">Remove</button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between border-t pt-4 text-lg">
            <div className="font-semibold">Total</div>
            <div className="font-bold">${cartTotal.toFixed(2)}</div>
          </div>

          <div className="flex justify-end">
            <Link to="/checkout" className="rounded bg-green-600 px-5 py-2.5 text-white hover:bg-green-700">Checkout</Link>
          </div>
        </div>
      )}
    </section>
  )
}