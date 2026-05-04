"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = {
  src?: string;
  alt: string;
  zoom?: number; // contoh 2.2
  priority?: boolean;
  sizes?: string;
  className?: string; // optional tambahan
};

export function ProductZoom({
  src,
  alt,
  zoom = 2.2,
  priority,
  sizes,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hover, setHover] = useState(false);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const cx = Math.min(100, Math.max(0, x));
    const cy = Math.min(100, Math.max(0, y));

    el.style.setProperty("--px", `${cx}%`);
    el.style.setProperty("--py", `${cy}%`);
  }

  if (!src) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-black/[0.03] text-xs text-black/50">
        Image missing
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={[
        "relative h-full w-full overflow-hidden rounded-2xl bg-black/[0.02] cursor-zoom-in",
        className ?? "",
      ].join(" ")}
      style={
        {
          // default origin tengah
          ["--px" as any]: "50%",
          ["--py" as any]: "50%",
        } as React.CSSProperties
      }
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onMouseMove={onMove}
      onTouchStart={() => setHover(false)}
    >
      {/* INI LAYER YANG DI-ZOOM (bukan <img>) */}
      <div
        className="absolute inset-0 will-change-transform transition-transform duration-200 ease-out"
        style={{
          transformOrigin: "var(--px) var(--py)",
          transform: hover ? `scale(${zoom})` : "scale(1)",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </div>

      {/* subtle overlay biar kerasa premium */}
      <div
        className={[
          "pointer-events-none absolute inset-0 transition-opacity duration-200",
          hover ? "opacity-100" : "opacity-0",
        ].join(" ")}
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(0,0,0,0.02))",
        }}
      />
    </div>
  );
}
