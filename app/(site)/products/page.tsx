"use client";

import { useMemo, useState } from "react";
import { products as allProducts } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type SortKey = "newest" | "price-asc" | "price-desc";

export default function ProductsPage() {
  const [sort, setSort] = useState<SortKey>("newest");

  const products = useMemo(() => {
    const copy = [...allProducts];

    // newest = as-is (mock)
    if (sort === "price-asc") copy.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") copy.sort((a, b) => b.price - a.price);

    return copy;
  }, [sort]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="flex flex-col gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
            Catalog
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
            Products
          </h1>
          <p className="mt-2 text-sm text-black/60">
            Minimal grid, premium details.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70"
            htmlFor="sort"
          >
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-11 rounded-full border border-black/10 bg-white px-4 text-sm text-black/80 focus:border-black/30 focus:outline-none"
            aria-label="Sort products"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low</option>
            <option value="price-desc">Price: High</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
