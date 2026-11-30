"use client";

import Link from "next/link"; // Added Link import
import { useCart } from "@/context/CartContext";
import { Trash2, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-black text-white px-4">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-400 mb-8 text-center max-w-md">
          You haven't added any equipment to your rental cart yet. Browse our
          catalogue and find the gear you need for your next production.
        </p>
        <Link
          href="/#hire"
          className="px-8 py-3 bg-amber-400 text-black font-semibold rounded-lg hover:bg-amber-300 transition-colors"
        >
          Browse Equipment
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Your Rental Cart</h1>

        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
          {/* Cart Items */}
          <div className="divide-y divide-zinc-800">
            {cart.map((item) => (
              <div
                key={item.id}
                className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-zinc-400">{item.category}</p>
                  <p className="text-amber-400 font-medium mt-1">
                    KES {item.pricePerDay.toLocaleString()} / day
                  </p>
                </div>

                <div className="flex items-center gap-6 w-full sm:w-auto justify-between">
                  {/* Quantity Controls */}
                  <div className="flex items-center border border-zinc-700 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-l-lg transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-r-lg transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-zinc-500 hover:text-red-400 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="p-6 bg-zinc-900/50 border-t border-zinc-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-zinc-400">Subtotal</span>
              <span className="text-zinc-300">
                KES {(cartTotal / 0.9).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center mb-4 text-green-400">
              <span>10% Discount</span>
              <span>- KES {(cartTotal / 0.9 * 0.1).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold mb-6">
              <span>Total</span>
              <span className="text-amber-400">
                KES {cartTotal.toLocaleString()}
              </span>
            </div>

            {/* Wired up button */}
            <Link
              href="/checkout"
              className="w-full flex items-center justify-center gap-2 py-4 bg-amber-400 text-black font-semibold rounded-lg hover:bg-amber-300 transition-colors"
            >
              Proceed to Checkout
              <ArrowRight size={20} />
            </Link>
            <p className="text-center text-xs text-zinc-500 mt-4">
              You will be asked to log in or create an account to complete your
              booking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}