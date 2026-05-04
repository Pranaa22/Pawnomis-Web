import "./globals.css";
import type { Metadata } from "next";
import { CartProvider } from "@/store/cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Pawnomis",
    template: "%s · Pawnomis",
  },
  description: "Pawnomis — streetwear, Y2K, edgy but clean.",
  openGraph: {
    title: "Pawnomis",
    description: "Pawnomis — streetwear, Y2K, edgy but clean.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
