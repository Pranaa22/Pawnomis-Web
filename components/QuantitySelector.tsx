"use client";

export function QuantitySelector({
  value,
  onChange,
  disabled,
}: {
  value: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black">
        Quantity
      </p>

      <div className="mt-3 inline-flex overflow-hidden rounded-xl border border-black/10">
        <button
          type="button"
          className="h-10 w-10 border-r border-black/10 text-black/70 hover:bg-black/[0.03] disabled:opacity-40"
          onClick={() => onChange(Math.max(1, value - 1))}
          disabled={disabled || value <= 1}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <div className="flex h-10 w-12 items-center justify-center text-sm font-semibold text-black">
          {value}
        </div>
        <button
          type="button"
          className="h-10 w-10 border-l border-black/10 text-black/70 hover:bg-black/[0.03] disabled:opacity-40"
          onClick={() => onChange(Math.min(99, value + 1))}
          disabled={disabled}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
    </div>
  );
}
