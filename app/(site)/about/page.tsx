import type { Metadata } from "next";
import { buildTitle } from "@/lib/seo";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: buildTitle("About"),
  description:
    "Pawnomis story—streetwear, Y2K, edgy, clean-modern. Built with premium feel and sharp details.",
};

export default function AboutPage() {
  return (
    <Section className="py-10">
      <h1 className="text-2xl font-black tracking-tight md:text-3xl">
        About Pawnomis
      </h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65 md:text-base">
        Pawnomis lahir dari obsesi sama detail: tekstur (croco/snake), hardware
        yang solid, dan vibe edgy yang tetap clean. Kita pengen bikin pieces
        yang kelihatan premium tanpa harus ribet.
      </p>

      <div className="mt-8 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-bold">Value: Detail First</p>
          <p className="mt-2 text-sm text-white/60">
            Micro-detail yang berasa: finishing rapi, proporsi pas, dan material
            feel.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-bold">Value: Wearable Edgy</p>
          <p className="mt-2 text-sm text-white/60">
            Sharp, tapi gampang di-mix dengan outfit sehari-hari.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-bold">Value: Clean Modern</p>
          <p className="mt-2 text-sm text-white/60">
            UI/branding yang minimal dan elegan—biar produk yang ngomong.
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-black/20 p-7">
        <p className="text-sm font-semibold text-white/80">Tagline</p>
        <p className="mt-2 text-xl font-black tracking-tight">
          “Edgy that stays clean.”
        </p>
        <p className="mt-2 text-sm text-white/60">
          Biar outfit kamu tetap tajam, tapi nggak berantakan.
        </p>
      </div>
    </Section>
  );
}
