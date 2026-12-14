"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Star } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  featuredLayout?: boolean;
}

export default function ProductCard({
  product,
  featuredLayout = false,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  if (featuredLayout) {
    return (
      <div className="flex flex-col gap-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md sm:flex-row lg:col-span-2">
        {/* Left Image */}
        <Link
          href={`/product/${product.id}`}
          className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-lg bg-slate-50 sm:w-5/12"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover transition duration-300 hover:scale-105"
          />
        </Link>

        {/* Right Details */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <Link href={`/product/${product.id}`}>
              <h3 className="text-2xl font-bold text-[#0F172A] hover:text-[#0758A8]">
                {product.title}
              </h3>
            </Link>
            <p className="mt-1 text-xl font-bold text-[#0F172A]">
              ${product.price}
            </p>

            {/* Rating Stars */}
            <div className="mt-2 flex items-center gap-1">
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

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400">Category</p>
              <p className="mt-0.5 text-sm font-medium text-slate-800">
                {product.category}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0758A8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#054585]"
          >
            {added ? (
              <>
                <Check size={16} /> Added to Cart
              </>
            ) : (
              "Add to Cart"
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md">
      <div>
        <Link
          href={`/product/${product.id}`}
          className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-50"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-300 hover:scale-105"
          />
        </Link>

        <Link href={`/product/${product.id}`}>
          <h3 className="mt-3 text-base font-semibold text-[#0F172A] hover:text-[#0758A8]">
            {product.title}
          </h3>
        </Link>

        <p className="mt-0.5 text-base font-bold text-[#0F172A]">
          ${product.price}
        </p>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0758A8] py-2 text-sm font-medium text-white transition hover:bg-[#054585]"
      >
        {added ? (
          <>
            <Check size={15} /> Added
          </>
        ) : (
          "Add to Cart"
        )}
      </button>
    </div>
  );
}