"use client";

import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PackageX } from "lucide-react";
import { BRANDS, CATEGORIES, PRODUCTS } from "@/data/products";
import { Category } from "@/types/product";
import Sidebar from "@/components/Sidebar";
import ProductCard from "@/components/ProductCard";

function parseCategory(raw: string | null): Category {
  if (!raw) return "All";
  const match = CATEGORIES.find(
    (c) => c.toLowerCase() === raw.toLowerCase()
  );
  return match ?? "All";
}

function parseBrand(raw: string | null): string {
  if (!raw) return "All";
  const match = BRANDS.find(
    (b) => b.toLowerCase() === raw.toLowerCase()
  );
  return match ?? "All";
}

function parsePriceRange(raw: string | null): [number, number] {
  if (!raw) return [0, 1000];
  const parts = raw.split("-");
  if (parts.length !== 2 || parts[0].trim() === "" || parts[1].trim() === "") {
    return [0, 1000];
  }
  const min = Number(parts[0]);
  const max = Number(parts[1]);
  if (Number.isNaN(min) || Number.isNaN(max)) return [0, 1000];
  return [Math.max(0, min), Math.max(min, max)];
}

export default function ProductListingClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedCategory = parseCategory(searchParams.get("category"));
  const selectedBrand = parseBrand(searchParams.get("brand"));
  const searchQuery = searchParams.get("q") || "";
  const [minPrice, maxPrice] = parsePriceRange(searchParams.get("price"));

  const updateUrlParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === "All") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    const qs = params.toString();
    router.replace(qs ? `/?${qs}` : "/", { scroll: false });
  };

  const handleCategoryChange = (category: Category) => {
    updateUrlParams({
      category: category === "All" ? null : category.toLowerCase(),
    });
  };

  const handleBrandChange = (brand: string) => {
    updateUrlParams({ brand: brand === "All" ? null : brand });
  };

  const handlePriceChange = (min: number, max: number) => {
    updateUrlParams({
      price: min === 0 && max === 1000 ? null : `${min}-${max}`,
    });
  };

  const resetAllFilters = () => {
    router.replace("/", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesBrand =
        selectedBrand === "All" || product.brand === selectedBrand;
      const matchesPrice =
        product.price >= minPrice && product.price <= maxPrice;
      const matchesSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q);

      return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
    });
  }, [selectedCategory, selectedBrand, minPrice, maxPrice, searchQuery]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Left Sidebar */}
        <Sidebar
          selectedCategory={selectedCategory}
          selectedBrand={selectedBrand}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onCategoryChange={handleCategoryChange}
          onBrandChange={handleBrandChange}
          onPriceChange={handlePriceChange}
        />

        {/* Right Product Grid */}
        <section className="flex-1">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-3xl font-bold text-[#002244]">
              Product Listing
            </h1>
            {(selectedCategory !== "All" ||
              selectedBrand !== "All" ||
              searchQuery ||
              minPrice !== 0 ||
              maxPrice !== 1000) && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-sm font-medium text-[#0758A8] hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-slate-100">
              <PackageX size={44} className="text-slate-300" />
              <h2 className="mt-4 text-lg font-semibold text-slate-800">
                No products found
              </h2>
              <p className="mt-1 max-w-sm text-sm text-slate-500">
                Try adjusting your search query, category, or price range to
                discover matching items.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 rounded-lg bg-[#0758A8] px-5 py-2 text-sm font-medium text-white hover:bg-[#054585]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  featuredLayout={
                    Boolean(product.featured) && filteredProducts.length > 2
                  }
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}