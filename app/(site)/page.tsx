// app/page.tsx
import Image from "next/image";

export default function HomePage() {
  return (
    <div>
      {/* HERO / BANNER */}
      <section className="-mt-[64px]">
        <div className="relative z-0 h-[100vh] w-full">
          <Image
            src="/images/home/banner2.png"
            alt="Pawnomis Banner"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </section>
    </div>
  );
}
