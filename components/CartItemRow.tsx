"use client";

import Link from "next/link";
import { ProductImage } from "./ProductImage";
import { useCart } from "@/store/cart";
import { formatIDR } from "@/data/products";

export function CartItemRow({
  itemKey,
  name,
  slug,
  size,
  qty,
  price,
  image,
}: {
  itemKey: string;
  name: string;
  slug: string;
  size: string;
  qty: number;
  price: number;
  image: string | null;
}) {
  const { setQty, removeItem } = useCart();

  return (
    <div className="grid gap-4 border-b border-black/10 py-5 md:grid-cols-[96px_1fr_auto] md:items-center">
      <div className="relative aspect-[4/5] w-24 overflow-hidden rounded-xl border border-black/10 bg-black/[0.02]">
        <ProductImage
        src={image ?? "/images/placeholder.png"}
        alt={name}
        className="object-cover"
        sizes="96px"
      />
      </div>

      <div>
        <Link
          href={`/products/${slug}`}
          className="text-[12px] font-semibold uppercase tracking-[0.18em] text-black hover:underline"
        >
          {name}
        </Link>

        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-black/70">
          <span className="inline-flex rounded-full border border-black/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
            Size: {size}
          </span>
          <span className="text-sm">{formatIDR(price)}</span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="inline-flex overflow-hidden rounded-xl border border-black/10">
            <button
              className="h-10 w-10 border-r border-black/10 text-black/70 hover:bg-black/[0.03]"
              aria-label="Decrease quantity"
              onClick={() => setQty(itemKey, Math.max(1, qty - 1))}
            >
              −
            </button>
            <div className="flex h-10 w-12 items-center justify-center text-sm font-semibold text-black">
              {qty}
            </div>
            <button
              className="h-10 w-10 border-l border-black/10 text-black/70 hover:bg-black/[0.03]"
              aria-label="Increase quantity"
              onClick={() => setQty(itemKey, Math.min(99, qty + 1))}
            >
              +
            </button>
          </div>

          <button
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/60 hover:text-black"
            aria-label="Remove item"
            onClick={() => removeItem(itemKey)}
          >
            Remove
          </button>
        </div>
      </div>

      <div className="text-sm font-semibold text-black md:text-right">
        {formatIDR(price * qty)}
      </div>
    </div>
  );
}
