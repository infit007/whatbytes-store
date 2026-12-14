"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Header() {
    const { totalItems } = useCart();
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const urlQuery = searchParams.get("q") || "";
    const [draftQuery, setDraftQuery] = useState<string | null>(null);
    const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);

    if (urlQuery !== prevUrlQuery) {
        setPrevUrlQuery(urlQuery);
        if (urlQuery === "") {
            setDraftQuery(null);
        }
    }

    const query = draftQuery ?? urlQuery;

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setDraftQuery(value);

        const params = new URLSearchParams(searchParams.toString());
        if (value.trim()) {
            params.set("q", value);
        } else {
            params.delete("q");
        }

        const queryString = params.toString();
        const target = queryString ? `/?${queryString}` : "/";
        if (pathname === "/") {
            router.replace(target, { scroll: false });
        }
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams(searchParams.toString());
        if (query.trim()) {
            params.set("q", query.trim());
        } else {
            params.delete("q");
        }
        setDraftQuery(null);
        router.push(params.toString() ? `/?${params.toString()}` : "/");
    };

    return (
        <header className="sticky top-0 z-40 bg-[#0758A8] text-white shadow-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
                {/* Left: Logo */}
                <Link
                    href="/"
                    onClick={() => setDraftQuery(null)}
                    className="text-3xl font-bold tracking-tight text-white hover:opacity-95"
                >
                    Logo
                </Link>

                {/* Center: Search Bar */}
                <form
                    onSubmit={handleSearchSubmit}
                    className="relative flex-1 max-w-md"
                >
                    <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/80"
                        size={18}
                    />
                    <input
                        type="text"
                        value={query}
                        onFocus={() => {
                            if (draftQuery === null) setDraftQuery(urlQuery);
                        }}
                        onBlur={() => {
                            if (pathname === "/") setDraftQuery(null);
                        }}
                        onChange={handleSearchChange}
                        placeholder="Search for products..."
                        aria-label="Search for products"
                        className="w-full rounded-lg border border-white/40 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/75 outline-none transition focus:border-white focus:bg-white/10"
                    />
                </form>

                {/* Right: Cart Button with Badge + Avatar */}
                <div className="flex items-center gap-3">
                    <Link
                        href="/cart"
                        className="relative flex items-center gap-2 rounded-lg bg-[#002855] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#001d3d]"
                    >
                        <ShoppingCart size={18} />
                        <span className="hidden sm:inline">Cart</span>
                        {totalItems > 0 && (
                            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-bold text-[#002855] shadow">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    <button
                        type="button"
                        aria-label="User profile"
                        className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#002855]/70 text-white transition hover:bg-[#002855] sm:flex"
                    >
                        <User size={18} />
                    </button>
                </div>
            </div>
        </header>
    );
}