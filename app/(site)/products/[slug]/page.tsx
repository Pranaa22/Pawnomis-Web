import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { ProductDetailClient } from "./product-detail-client";

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-8 md:px-8 md:py-12">
      <ProductDetailClient product={product} />
    </main>
  );
}
