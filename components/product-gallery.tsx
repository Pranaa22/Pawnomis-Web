"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const safeImages = useMemo(
    () => (images.length ? images : ["/og.png"]),
    [images]
  );
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-black/30">
        <Image
          src={safeImages[active]}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {safeImages.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            className={cn(
              "relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border bg-black/25 transition",
              idx === active
                ? "border-white/40"
                : "border-white/10 hover:border-white/25"
            )}
            onClick={() => setActive(idx)}
            aria-label={`Select image ${idx + 1}`}
          >
            <Image
              src={src}
              alt={`${alt} thumbnail ${idx + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
