"use client";

import { useMemo, useState } from "react";
import { products, categories, type CategoryFilter } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SortKey = "newest" | "price-asc" | "price-desc";

export function ProductsClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [sort, setSort] = useState<SortKey>("newest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = products.filter((p) => {
      const matchesCategory =
        category === "All" ? true : p.category === category;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });

    // newest = keep original order (data already newest-ish at top)
    if (sort === "price-asc")
      list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc")
      list = [...list].sort((a, b) => b.price - a.price);

    return list;
  }, [query, category, sort]);

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="md:col-span-1">
          <label
            className="text-xs font-semibold text-white/70"
            htmlFor="search"
          >
            Search
          </label>
          <Input
            id="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari: croco, snake, spike..."
            aria-label="Search products"
            className="mt-2"
          />
        </div>

        <div className="md:col-span-1">
          <label
            className="text-xs font-semibold text-white/70"
            htmlFor="category"
          >
            Category
          </label>
          <Select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryFilter)}
            aria-label="Filter category"
            className="mt-2"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-1">
          <label className="text-xs font-semibold text-white/70" htmlFor="sort">
            Sort
          </label>
          <Select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort products"
            className="mt-2"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/60">
        <span>Showing</span>
        <Badge className="border-white/15 bg-white/5">{filtered.length}</Badge>
        <span>items</span>

        {(query || category !== "All" || sort !== "newest") && (
          <button
            type="button"
            className={cn(
              "ml-auto rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/75",
              "hover:bg-white/10 active:scale-[0.98]"
            )}
            onClick={() => {
              setQuery("");
              setCategory("All");
              setSort("newest");
            }}
            aria-label="Reset filters"
          >
            Reset
          </button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <p className="text-sm font-semibold">No results</p>
          <p className="mt-1 text-sm text-white/60">
            Coba ganti keyword atau reset filter.
          </p>
        </div>
      )}
    </div>
  );
}
