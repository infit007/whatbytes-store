"use client";

import React from "react";
import { BRANDS, CATEGORIES } from "@/data/products";
import { Category } from "@/types/product";

interface SidebarProps {
  selectedCategory: Category;
  selectedBrand: string;
  minPrice: number;
  maxPrice: number;
  onCategoryChange: (category: Category) => void;
  onBrandChange: (brand: string) => void;
  onPriceChange: (min: number, max: number) => void;
}

const SLIDER_MIN = 0;
const SLIDER_MAX = 1000;
const PRESET_MAX_PRICES = [100, 250, 500, 1000, 5000];

export default function Sidebar({
  selectedCategory,
  selectedBrand,
  minPrice,
  maxPrice,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
}: SidebarProps) {
  const clampedMin = Math.max(SLIDER_MIN, Math.min(minPrice, SLIDER_MAX));
  const clampedMax = Math.max(SLIDER_MIN, Math.min(maxPrice, SLIDER_MAX));

  const leftPercent = (clampedMin / SLIDER_MAX) * 100;
  const rightPercent = 100 - (clampedMax / SLIDER_MAX) * 100;

  return (
    <aside className="w-full space-y-5 lg:w-64 lg:shrink-0">
      {/* Top Card: Royal Blue Filters */}
      <div className="rounded-xl bg-[#0758A8] p-5 text-white shadow-sm">
        <h2 className="text-xl font-bold">Filters</h2>

        {/* Category Radio List */}
        <div className="mt-4">
          <h3 className="text-sm font-semibold text-white/95">Category</h3>
          <div className="mt-3 space-y-2.5">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <label
                  key={category}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-white/90 hover:text-white"
                >
                  <input
                    type="radio"
                    name="category-primary"
                    checked={isSelected}
                    onChange={() => onCategoryChange(category)}
                    className="sr-only"
                  />
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      isSelected ? "border-white" : "border-white/50"
                    }`}
                  >
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-white" />
                    )}
                  </span>
                  <span>{category}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Price Dual Range Slider */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-white/95">Price</h3>

          <div className="relative mt-4 h-5">
            {/* Base track */}
            <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-white/30" />
            {/* Active range track */}
            <div
              className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-white"
              style={{
                left: `${leftPercent}%`,
                right: `${rightPercent}%`,
              }}
            />

            {/* Min Thumb */}
            <input
              type="range"
              min={SLIDER_MIN}
              max={SLIDER_MAX}
              step={10}
              value={clampedMin}
              aria-label="Minimum price"
              onChange={(e) => {
                const nextMin = Math.min(Number(e.target.value), clampedMax - 10);
                onPriceChange(nextMin, maxPrice > SLIDER_MAX ? maxPrice : clampedMax);
              }}
              className={`range-slider-thumb absolute inset-0 h-full w-full ${
                clampedMin >= SLIDER_MAX - 100 ? "z-20" : "z-10"
              }`}
            />

            {/* Max Thumb */}
            <input
              type="range"
              min={SLIDER_MIN}
              max={SLIDER_MAX}
              step={10}
              value={clampedMax}
              aria-label="Maximum price"
              onChange={(e) => {
                const nextMax = Math.max(Number(e.target.value), clampedMin + 10);
                onPriceChange(clampedMin, nextMax);
              }}
              className="range-slider-thumb absolute inset-0 z-10 h-full w-full"
            />
          </div>

          <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-white/90">
            <span>{clampedMin}</span>
            <span>{clampedMax}</span>
          </div>
        </div>
      </div>

      {/* Bottom Card: White Brand & Max Price Card */}
      <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
        <h2 className="text-lg font-bold text-[#0F172A]">Brand</h2>

        <div className="mt-3 space-y-2.5">
          {BRANDS.map((brand) => {
            const isSelected = selectedBrand === brand;
            return (
              <label
                key={brand}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 hover:text-slate-900"
              >
                <input
                  type="radio"
                  name="brand-filter"
                  checked={isSelected}
                  onChange={() => onBrandChange(brand)}
                  className="h-4 w-4 accent-[#0758A8]"
                />
                <span>{brand}</span>
              </label>
            );
          })}
        </div>

        {/* Price Dropdown / Input */}
        <div className="mt-5">
          <label
            htmlFor="max-price-select"
            className="block text-sm font-bold text-[#0F172A]"
          >
            Price
          </label>
          <select
            id="max-price-select"
            value={maxPrice}
            onChange={(e) => {
              const nextMax = Number(e.target.value);
              const nextMin = minPrice > nextMax ? 0 : minPrice;
              onPriceChange(nextMin, nextMax);
            }}
            className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-[#0758A8]"
          >
            {!PRESET_MAX_PRICES.includes(maxPrice) && (
              <option value={maxPrice}>Up to ${maxPrice}</option>
            )}
            <option value={100}>Up to $100</option>
            <option value={250}>Up to $250</option>
            <option value={500}>Up to $500</option>
            <option value={1000}>Up to $1000</option>
            <option value={5000}>Up to $5000</option>
          </select>
        </div>
      </div>
    </aside>
  );
}