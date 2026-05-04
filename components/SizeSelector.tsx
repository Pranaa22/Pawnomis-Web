"use client";

import type { CartSize } from "@/store/cart";

export function SizeSelector({
  sizes,
  value,
  onChange,
  error,
}: {
  sizes: CartSize[];
  value: CartSize | null;
  onChange: (s: CartSize) => void;
  error?: string | null;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black">
          Size
        </p>
        {error ? (
          <p className="text-xs font-semibold text-[#7B1D2A]" role="alert">
            {error}
          </p>
        ) : null}
      </div>

      <div className="mt-3 grid grid-cols-5 gap-2">
        {sizes.map((s) => {
          const active = value === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => onChange(s)}
              className={[
                "h-10 rounded-xl border text-[11px] font-semibold uppercase tracking-[0.18em] transition",
                active
                  ? "border-black bg-black text-white"
                  : "border-black/10 bg-white text-black/70 hover:border-black/30 hover:text-black",
              ].join(" ")}
              aria-pressed={active}
              aria-label={`Select size ${s}`}
            >
              {s}
            </button>
          );
        })}
      </div>
    </div>
  );
}
