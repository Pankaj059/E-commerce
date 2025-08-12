'use client'

import { useCartStore } from '../store/cartStore'
import Link from 'next/link'

export default function CartPage() {
  const { cart, RemoveFromCart } = useCartStore()

  const totalPrice = cart.reduce((sum, item) => sum + parseFloat(item.price), 0)

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center mt-10">
          <p className="text-gray-600 mb-4">Your cart is empty.</p>
          <Link href="/products">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Browse Products
            </button>
          </Link>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow">
          {cart.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between border-b py-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={product.images?.[0]}
                  alt={product.title}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <h2 className="text-xl font-semibold">{product.title}</h2>
                  <p className="text-gray-600 text-sm">{product.description}</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-lg font-bold">${product.price}</p>
                <button
                  onClick={() => RemoveFromCart(product.id)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between mt-6 text-xl font-semibold">
            <span>Total:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className="text-right mt-6">
            <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
