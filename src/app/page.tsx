import React, { Suspense } from "react";
import ProductListingClient from "@/components/ProductListingClient";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-center text-slate-500">
          Loading products...
        </div>
      }
    >
      <ProductListingClient />
    </Suspense>
  );
}