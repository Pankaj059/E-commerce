"use client";
import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import { Product, useCartStore } from "../store/cartStore";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const { RemoveFromCart, addToCart, isInCart } = useCartStore();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };
    fetchProducts();
  }, []);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow-md rounded-lg p-4">
            <img
              src={product.images?.[0]}
              alt={product.title}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold">{product.title}</h2>
            <p className="text-gray-600">{product.description}</p>
            <p className="text-black font-bold mt-2">${product.price}</p>
            <button
              onClick={() =>
                isInCart(product.id)
                  ? RemoveFromCart(product.id)
                  : addToCart(product)
              }
              className={`mt-4 px-4 py-2 rounded-md font-medium ${
                isInCart(product.id)
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-green-500 text-white hover:bg-green-600"
              }`}
            >
              {isInCart(product.id) ? "Remove from Cart" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
