"use client"
import Link from "next/link";
import { useCartStore } from "./store/cartStore";

export default function Home() {
  const { cart } = useCartStore()

  return (
  <>
  <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Welcome to Mini E-Commerce</h1>

      {cart.length === 0 ? (
        <div className="text-center mt-10">
          <p className="text-gray-600 mb-4">You haven't added any products yet.</p>
          <Link href="/products">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Browse Products
            </button>
          </Link>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-semibold mb-4 text-center">Your Selected Products</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {cart.map((product) => (
              <div key={product.id} className="bg-white p-4 rounded-lg shadow">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-bold">{product.title}</h3>
                <p className="text-gray-600 text-sm">{product.description}</p>
                <p className="font-semibold mt-2">${product.price}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  </>
  );
}
