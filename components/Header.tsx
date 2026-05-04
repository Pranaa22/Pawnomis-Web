"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/store/cart";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const { items } = useCart();
  const cartCount = useMemo(
    () => items.reduce((sum, it) => sum + it.qty, 0),
    [items]
  );

  const [isTop, setIsTop] = useState(true);

  useEffect(() => {
    if (!isHome) {
      setIsTop(false);
      return;
    }

    const TOP_THRESHOLD = 8; // <= ini dianggap "paling atas"

    const onScroll = () => {
      setIsTop(window.scrollY <= TOP_THRESHOLD);
    };

    // init (kadang butuh 1 frame biar akurat setelah render)
    requestAnimationFrame(() => onScroll());

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const transparentAtTop = isHome && isTop;

  return (
    <header
      className={[
        "sticky top-0 z-50 border-b transition-colors duration-200",
        transparentAtTop
          ? "border-transparent"
          : "border-black/10 bg-white/85 backdrop-blur",
      ].join(" ")}
      // ✅ paksa bener-bener transparan (anti “masih keliatan putih”)
      style={
        transparentAtTop
          ? {
              backgroundColor: "transparent",
              backdropFilter: "none",
              WebkitBackdropFilter: "none",
              borderColor: "transparent",
            }
          : undefined
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        {/* Left: Logo */}
        <Link href="/" aria-label="Pawnomis Home" className="flex items-center">
          <Image
            src="/images/home/PAWNOMIS_black.svg"
            alt="Pawnomis"
            width={180}
            height={40}
            priority
            className="h-8 w-auto"
          />
        </Link>

        {/* Right: Nav */}
        <nav className="flex items-center gap-8">
          <Link
            href="/products"
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70 hover:text-black"
          >
            Products
          </Link>
          <Link
            href="/account"
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70 hover:text-black"
          >
            Account
          </Link>
          <Link
            href="/cart"
            className="relative text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70 hover:text-black"
          >
            Cart
            {cartCount > 0 && (
              <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1.5 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
