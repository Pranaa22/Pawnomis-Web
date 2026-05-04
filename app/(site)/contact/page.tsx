import type { Metadata } from "next";
import { buildTitle } from "@/lib/seo";
import { Section } from "@/components/section";
import { ContactClient } from "./contact-client";

export const metadata: Metadata = {
  title: buildTitle("Contact"),
  description:
    "Contact Pawnomis—send a message (dummy) and connect via Instagram.",
};

export default function ContactPage() {
  return (
    <Section className="py-10">
      <h1 className="text-2xl font-black tracking-tight md:text-3xl">
        Contact
      </h1>
      <p className="mt-2 text-sm text-white/60">
        Kirim pesan (dummy) atau langsung DM Instagram.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <ContactClient />
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
          <p className="text-sm font-bold">Social</p>
          <p className="mt-2 text-sm text-white/60">
            Fast response biasanya lewat Instagram. Kalau mau collab / custom
            request, DM aja.
          </p>

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl bg-pawn-accent px-4 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
            aria-label="Open Instagram (opens in new tab)"
          >
            Open Instagram
          </a>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs font-semibold text-white/70">Heads up</p>
            <p className="mt-1 text-xs text-white/60">
              Form ini belum ada backend. Jadi “message sent” hanya simulasi UI
              (sesuai request).
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
