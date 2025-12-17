"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-2xl md:text-3xl font-extrabold text-green-700 mb-6">Your Cart</h1>
        {items.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow">
            <p>Your cart is empty.</p>
            <Link href="/shop" className="inline-block mt-4 px-4 py-2 bg-green-600 text-white rounded-full">Go to Shop</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              {items.map((i) => (
                <div key={i.id} className="bg-white p-4 rounded-lg shadow flex gap-4 items-center">
                  <div className="relative w-20 h-20 rounded overflow-hidden">
                    <Image src={i.image} alt={i.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-green-800">{i.name}</div>
                    <div className="text-sm text-gray-500">Rs {i.price.toFixed(2)}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => updateQuantity(i.id, i.quantity - 1)} className="px-2 py-1 bg-gray-100 rounded">-</button>
                      <span>{i.quantity}</span>
                      <button onClick={() => updateQuantity(i.id, i.quantity + 1)} className="px-2 py-1 bg-gray-100 rounded">+</button>
                    </div>
                  </div>
                  <button onClick={() => removeItem(i.id)} className="text-red-600 hover:underline">Remove</button>
                </div>
              ))}
            </div>
            <div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>Rs {totalPrice.toFixed(2)}</span>
                </div>
                <Link href="/checkout" className="block mt-4 px-4 py-2 text-center bg-green-600 text-white rounded-full">Checkout</Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}


