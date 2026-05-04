"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { formatIDR, products } from "@/data/products";
import type { Product } from "@/types/product";
import type { CartSize } from "@/store/cart";
import { useCart } from "@/store/cart";

import { ProductImage } from "@/components/ProductImage";
import { SizeSelector } from "@/components/SizeSelector";
import { QuantitySelector } from "@/components/QuantitySelector";

import { ProductZoom } from "@/components/ProductZoom";


export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();

  const [size, setSize] = useState<CartSize | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState<string | null>(null);

  // gallery state
  const [activeIndex, setActiveIndex] = useState(0);

  const stockLabel =
    product.stock <= 0
      ? "Out of Stock"
      : product.stock <= 3
      ? "Low Stock"
      : "In Stock";

  const canAdd = product.stock > 0;

  const images = (product.images ?? []).filter(Boolean);
  const activeSrc = images[activeIndex] ?? images[0];

  const related = useMemo(() => {
    return products.filter((p) => p.id !== product.id).slice(0, 4);
  }, [product.id]);

  function onAddToCart() {
    if (!size) {
      setSizeError("Select size");
      return;
    }
    setSizeError(null);
    addItem(product, size, qty);
  }

  return (
    <>
      <div className="grid gap-10 md:grid-cols-2 md:gap-12">
        {/* Left: Image + Thumbnails */}
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.02]">
            <div className="relative aspect-square">
            <ProductZoom
              src={activeSrc} // atau product.images?.[activeIndex]
              alt={product.name}
              zoom={2.2}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          </div>

          {/* thumbnails */}
          {images.length > 1 && (
            <div
              className="flex gap-3 overflow-x-auto pb-1"
              aria-label="Product images"
            >
              {images.map((src, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={[
                      "shrink-0 overflow-hidden rounded-xl border bg-white transition",
                      isActive
                        ? "border-black/40 ring-2 ring-black/10"
                        : "border-black/10 hover:border-black/30",
                    ].join(" ")}
                    aria-label={`View image ${i + 1}`}
                    aria-pressed={isActive}
                  >
                    <div className="relative h-14 w-14">
                      <ProductImage
                        src={src}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: PDP structure wajib */}
        <div>
          <h1 className="text-2xl font-black tracking-tight md:text-3xl">
            {product.name}
          </h1>

          <p className="mt-3 text-lg font-semibold text-black">
            {formatIDR(product.price)}
          </p>

          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-black/60">
            {stockLabel}
          </p>

          <div className="mt-8 space-y-8">
            <SizeSelector
              sizes={product.sizes}
              value={size}
              onChange={(s) => {
                setSize(s);
                setSizeError(null);
              }}
              error={sizeError}
            />

            <QuantitySelector
              value={qty}
              onChange={setQty}
              disabled={!canAdd}
            />

            <button
              type="button"
              onClick={onAddToCart}
              disabled={!canAdd}
              className={[
                "inline-flex h-12 w-full items-center justify-center rounded-full px-6 text-[11px] font-semibold uppercase tracking-[0.22em] transition",
                canAdd
                  ? "bg-black text-white hover:bg-black/90"
                  : "cursor-not-allowed bg-black/20 text-black/50",
              ].join(" ")}
              aria-label="Add to cart"
            >
              Add to Cart
            </button>

            <div className="h-px w-full bg-black/10" />

            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
                Deliver to:
              </p>
              <p className="text-sm text-black">Pick Area</p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
                Weight
              </p>
              <p className="text-sm text-black">{product.weightGrams}g</p>
            </div>

            <p className="text-sm text-black/70">
              Shipped within 48 hours (upon confirmation of payment).
            </p>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
                Details
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-black/70">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <a
              href={product.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-black/10 bg-white text-[11px] font-semibold uppercase tracking-[0.22em] text-black/80 hover:border-black/30"
              aria-label="Buy on Shopee"
            >
              Buy on Shopee
            </a>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mt-14 border-t border-black/10 pt-10">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
          You may also like
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {related.map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.slug}`}
              className="group block"
              aria-label={`View ${p.name}`}
            >
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                <div className="relative aspect-square bg-black/[0.02]">
                  <ProductImage
                    src={p.images?.[0]}
                    alt={p.name}
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-black">
                    {p.name}
                  </p>
                  <p className="mt-2 text-sm text-black/70">
                    {formatIDR(p.price)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
