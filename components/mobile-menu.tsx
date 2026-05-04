"use client";

import Link from "next/link";
import { useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      onClick={onClose}
    >
      <div
        className="absolute right-0 top-0 h-full w-[88%] max-w-sm border-l border-white/10 bg-pawn-panel p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <p className="text-base font-bold tracking-tight">Menu</p>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="mt-6 space-y-2 text-sm">
          <Link
            className="block rounded-xl px-3 py-3 text-white/80 hover:bg-white/10 hover:text-white"
            href="/"
            onClick={onClose}
          >
            Home
          </Link>
          <Link
            className="block rounded-xl px-3 py-3 text-white/80 hover:bg-white/10 hover:text-white"
            href="/products"
            onClick={onClose}
          >
            Shop
          </Link>
          <Link
            className="block rounded-xl px-3 py-3 text-white/80 hover:bg-white/10 hover:text-white"
            href="/about"
            onClick={onClose}
          >
            About
          </Link>
          <Link
            className="block rounded-xl px-3 py-3 text-white/80 hover:bg-white/10 hover:text-white"
            href="/contact"
            onClick={onClose}
          >
            Contact
          </Link>
        </nav>

        <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm font-semibold">Quick action</p>
          <p className="mt-1 text-xs text-white/60">
            Browse premium belts & accessories—clean edgy streetwear.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-pawn-accent px-4 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
            aria-label="Go to Shop"
            onClick={onClose}
          >
            Go to Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
