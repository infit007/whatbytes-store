"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(product.gallery[0] || product.image);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#0758A8] hover:underline"
      >
        <ArrowLeft size={16} /> Back to Products
      </Link>

      <div className="grid grid-cols-1 gap-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 md:grid-cols-2 md:p-8">
        {/* Left: Image Carousel / Gallery */}
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-50">
            <Image
              src={selectedImage}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {product.gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 ${
                    selectedImage === img
                      ? "border-[#0758A8]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.title} view ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0758A8]">
              {product.category}
            </span>

            <h1 className="mt-3 text-3xl font-bold text-[#002244]">
              {product.title}
            </h1>

            <div className="mt-2 flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.round(product.rating)
                        ? "fill-[#0758A8] text-[#0758A8]"
                        : "fill-slate-200 text-slate-200"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-slate-500">
                {product.rating.toFixed(1)} ({product.reviews.length} reviews)
              </span>
            </div>

            <p className="mt-4 text-3xl font-bold text-[#0F172A]">
              ${product.price}
            </p>

            <p className="mt-4 leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-6 text-sm text-slate-500">
              Brand:{" "}
              <span className="font-semibold text-slate-800">
                {product.brand}
              </span>
            </div>
          </div>

          {/* Quantity Selector + Add to Cart */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-700">
                Quantity:
              </span>
              <div className="inline-flex items-center rounded-lg border border-slate-200">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-slate-600 hover:bg-slate-50"
                >
                  <Minus size={16} />
                </button>
                <span className="min-w-10 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2.5 text-slate-600 hover:bg-slate-50"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0758A8] py-3.5 text-base font-semibold text-white transition hover:bg-[#054585]"
            >
              {added ? (
                <>
                  <Check size={18} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={18} /> Add to Cart — $
                  {(product.price * quantity).toFixed(2)}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 md:p-8">
        <h2 className="text-xl font-bold text-[#002244]">Customer Reviews</h2>
        {product.reviews.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            No reviews yet for this product.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {product.reviews.map((review) => (
              <div key={review.id} className="py-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-800">{review.author}</p>
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>
                <div className="mt-1 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < review.rating
                          ? "fill-[#0758A8] text-[#0758A8]"
                          : "fill-slate-200 text-slate-200"
                      }
                    />
                  ))}
                </div>
                <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}