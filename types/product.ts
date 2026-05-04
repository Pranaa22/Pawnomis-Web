export type ProductCategory = "Belt" | "Accessories";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number; // IDR
  category: ProductCategory;
  images: string[];
  description: string;
  shopeeUrl: string;
  tags: string[];

  // PDP extras (mock)
  stock: number; // 0 = out
  weightGrams: number;
  details: string[]; // bullet list materials/spec
  sizes: Array<"S" | "M" | "L" | "XL" | "XXL">;
};
