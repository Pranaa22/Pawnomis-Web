import Link from "next/link";


function FooterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black">
        {title}
      </h3>
      <div className="mt-3 space-y-2 text-sm text-black/70">{children}</div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <FooterSection title="Payment Method">
            <p>Bank Transfer</p>
            <p>QRIS</p>
            <p>E-Wallet</p>
          </FooterSection>

          <FooterSection title="Shipment Method">
            <p>JNE</p>
            <p>J&T</p>
            <p>SiCepat</p>
          </FooterSection>

          <FooterSection title="Policies">
            <Link href="/products" className="hover:text-black">
              Product Catalog
            </Link>
            <a className="hover:text-black" href="#" aria-label="Shipping policy">
              Shipping Policy
            </a>
            <a className="hover:text-black" href="#" aria-label="Return policy">
              Return Policy
            </a>
            <a className="hover:text-black" href="#" aria-label="Privacy policy">
              Privacy Policy
            </a>
          </FooterSection>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-black/10 pt-6 text-sm text-black/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Pawnomis. All rights reserved.</p>
          <p className="tracking-[0.08em]">STREETWEAR / Y2K / CLEAN-EDGY</p>
        </div>
      </div>
    </footer>
  );
}
