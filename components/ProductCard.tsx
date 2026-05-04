import Link from "next/link";
import { formatIDR } from "@/data/products";
import type { Product } from "@/types/product";
import { ProductImage } from "@/components/ProductImage";

function stockLabel(stock: number) {
  if (stock <= 0) return { text: "Out of Stock", tone: "neutral" as const };
  if (stock <= 3) return { text: "Low Stock", tone: "danger" as const };
  return { text: "In Stock", tone: "ok" as const };
}

export function ProductCard({ product }: { product: Product }) {
  const img1 = product.images?.[0];
  const img2 = product.images?.[1] ?? product.images?.[0]; // fallback aman

  const s = stockLabel(product.stock);

  const badgeClass =
    s.tone === "danger"
      ? "border-red-500/30 text-red-700"
      : s.tone === "ok"
      ? "border-black/15 text-black/70"
      : "border-black/15 text-black/50";

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block"
      aria-label={`View ${product.name}`}
    >
      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
        {/* Image frame */}
        <div className="relative aspect-square bg-black/[0.02]">
          {/* Base image */}
          <ProductImage
            src={img1}
            alt={product.name}
            className="object-cover transition-opacity duration-500 opacity-100 group-hover:opacity-0"
            sizes="(max-width: 768px) 50vw, 25vw"
          />

          {/* Hover image (fade in) */}
          <ProductImage
            src={img2}
            alt={product.name}
            className="object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-black">
              {product.name}
            </p>

            <span
              className={[
                "shrink-0 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]",
                badgeClass,
              ].join(" ")}
            >
              {s.text}
            </span>
          </div>

          <p className="mt-3 text-sm text-black/70">
            {formatIDR(product.price)}
          </p>
        </div>
      </div>
    </Link>
  );
}
