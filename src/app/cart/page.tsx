"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const shipping = subtotal > 0 ? (subtotal >= 200 ? 0 : 15) : 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    clearCart();
    setCheckoutComplete(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-[#002244]">Shopping Cart</h1>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0758A8] hover:underline"
        >
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
      </div>

      {checkoutComplete ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-slate-100">
          <CheckCircle2 size={48} className="text-emerald-600" />
          <h2 className="mt-4 text-2xl font-bold text-[#002244]">
            Order Placed Successfully!
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-600">
            Thank you for shopping with Whatbytes Store. Your order has been
            confirmed.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-lg bg-[#0758A8] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#054585]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-slate-100">
          <ShoppingBag size={48} className="text-slate-300" />
          <h2 className="mt-4 text-xl font-semibold text-slate-800">
            Your cart is empty
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Looks like you haven&apos;t added any products yet.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-lg bg-[#0758A8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#054585]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/product/${product.id}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-50"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <Link
                    href={`/product/${product.id}`}
                    className="text-base font-semibold text-[#0F172A] hover:text-[#0758A8]"
                  >
                    {product.title}
                  </Link>
                  <p className="text-xs text-slate-500">{product.category}</p>
                  <p className="mt-1 font-bold text-[#0F172A]">
                    ${product.price}
                  </p>
                </div>

                {/* Quantity Controls & Remove */}
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-lg border border-slate-200">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="p-2 text-slate-600 hover:bg-slate-50"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="p-2 text-slate-600 hover:bg-slate-50"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <p className="w-20 text-right font-bold text-[#0F172A]">
                    ${(product.price * quantity).toFixed(2)}
                  </p>

                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => removeFromCart(product.id)}
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-medium text-red-600 hover:underline"
            >
              Clear entire cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <h2 className="text-lg font-bold text-[#002244]">Price Summary</h2>

            <div className="mt-4 space-y-3 border-b border-slate-100 pb-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-medium text-slate-900">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div className="mt-4 flex justify-between text-base font-bold text-[#002244]">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-6 w-full rounded-lg bg-[#0758A8] py-3 text-sm font-semibold text-white transition hover:bg-[#054585]"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}