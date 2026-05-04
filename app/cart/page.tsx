"use client";

import Link from "next/link";
import { useCart } from "@/store/cart";
import { formatIDR } from "@/data/products";
import { CartItemRow } from "@/components/CartItemRow";

export default function CartPage() {
  const { items, subtotal, clear } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="flex flex-col gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
            Cart
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
            Your Items
          </h1>
          <p className="mt-2 text-sm text-black/60">
            Shipping calculated at checkout (mock).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/products"
            className="rounded-full border border-black/10 bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-black/80 hover:border-black/30"
          >
            Continue shopping
          </Link>
          {items.length ? (
            <button
              onClick={clear}
              className="rounded-full border border-black/10 bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-black/60 hover:text-black"
              aria-label="Clear cart"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_360px] md:gap-12">
        <div>
          {items.length ? (
            <div className="border-t border-black/10">
              {items.map((it) => (
                <CartItemRow
                  key={it.key}
                  itemKey={it.key}
                  name={it.name}
                  slug={it.slug}
                  size={it.size}
                  qty={it.qty}
                  price={it.price}
                  image={it.image}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-black/10 bg-white p-8">
              <p className="text-sm text-black/70">Cart is empty.</p>
              <Link
                href="/products"
                className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-white hover:bg-black/90"
              >
                Browse products
              </Link>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-2xl border border-black/10 bg-white p-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
            Summary
          </h2>

          <div className="mt-5 flex items-center justify-between text-sm">
            <span className="text-black/70">Subtotal</span>
            <span className="font-semibold text-black">
              {formatIDR(subtotal)}
            </span>
          </div>

          <div className="mt-4 h-px w-full bg-black/10" />

          <p className="mt-4 text-sm text-black/60">
            Shipped within 48 hours (upon confirmation of payment).
          </p>

          <button
            type="button"
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-black px-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-black/90 disabled:cursor-not-allowed disabled:bg-black/20"
            disabled={!items.length}
            aria-label="Checkout (mock)"
          >
            Checkout (mock)
          </button>
        </aside>
      </div>
    </div>
  );
}
