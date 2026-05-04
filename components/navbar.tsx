"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/store/cart";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "/home";
  const { items } = useCart();

  const cartCount = useMemo(
    () => items.reduce((acc, it) => acc + it.qty, 0),
    [items]
  );

  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    // hanya apply behavior transparan di Home
    if (!isHome) {
      setAtTop(false);
      return;
    }

    const onScroll = () => {
      setAtTop(window.scrollY <= 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const headerClass = cx(
    "sticky top-0 z-50 w-full transition-colors duration-200",
    // Default (non-home / home saat sudah scroll): gaya lo yang blur + putih
    !isHome || !atTop
      ? "border-b border-black/10 bg-white/85 backdrop-blur"
      : "border-b border-transparent bg-transparent backdrop-blur-0"
  );

  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        {/* LEFT: Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Pawnomis Home"
        >
          {/* Kalau lo udah ganti logo jadi image, tinggal taro <Image/> di sini */}
          <span className="text-sm font-black tracking-[0.14em] text-black">
            PAWNOMIS
          </span>
        </Link>

        {/* RIGHT: Nav */}
        <nav className="flex items-center gap-6">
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
