"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";

export default function CartDrawer() {
  const { isOpen, close } = useCartUI();
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  return (
    <div className={`fixed inset-0 z-[60] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
      <div className={`absolute inset-0 bg-black/40 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`} onClick={close} />
      <aside className={`absolute right-0 top-0 h-full w-[92%] sm:w-[420px] bg-white shadow-xl transition-transform ${isOpen ? "translate-x-0" : "translate-x-full"} flex flex-col`}>
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-green-700">Your Cart</h2>
          <button onClick={close} className="w-9 h-9 rounded-full bg-green-400 hover:bg-gray-200">✕</button>
        </div>
        <div className="p-4 overflow-y-auto max-h-[58vh]">
          {items.length === 0 ? (
            <div className="text-sm text-gray-600">Your cart is empty.</div>
          ) : (
            <div className="space-y-4">
              {items.map((i) => (
                <div key={i.id} className="flex gap-3 items-center">
                  <div className="relative w-16 h-16 rounded overflow-hidden">
                    <Image src={i.image} alt={i.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-green-800">{i.name}</div>
                    <div className="text-xs text-gray-500">Rs {i.price.toFixed(2)}</div>
                    <div className="mt-1 flex items-center gap-2">
                      <button onClick={() => updateQuantity(i.id, i.quantity - 1)} className="px-2 py-1 bg-gray-100 rounded">-</button>
                      <span className="min-w-5 text-center text-sm">{i.quantity}</span>
                      <button onClick={() => updateQuantity(i.id, i.quantity + 1)} className="px-2 py-1 bg-gray-100 rounded">+</button>
                    </div>
                  </div>
                  <button aria-label="Remove item" title="Remove" onClick={() => removeItem(i.id)} className="w-7 h-7 rounded-full bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center text-sm">✕</button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="p-4 border-t">
          <div className="flex justify-between text-sm font-semibold">
            <span className="text-gray-700">Total</span>
            <span className="text-green-700 font-extrabold">Rs {totalPrice.toFixed(2)}</span>
          </div>
          <div className="mt-3">
            <Link href="/checkout" onClick={close} className="block w-full px-3 py-2 text-center rounded-full bg-green-600 text-white">Checkout</Link>
          </div>
        </div>
      </aside>
    </div>
  );
}


