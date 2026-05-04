import Image from "next/image";

export function ProductImage({
  src,
  alt,
  className,
  priority,
  sizes,
}: {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const safeSrc = src || "/images/placeholder.jpg";

  return (
    <Image
      src={safeSrc}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
