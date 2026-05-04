"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Status = "idle" | "sending" | "sent";

export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const disabled = useMemo(() => {
    if (status === "sending") return true;
    return !name.trim() || !email.trim() || !message.trim();
  }, [name, email, message, status]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    await new Promise((r) => setTimeout(r, 700)); // dummy delay

    setStatus("sent");
    setName("");
    setEmail("");
    setMessage("");

    window.setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" aria-label="Contact form">
      <div>
        <label className="text-xs font-semibold text-white/70" htmlFor="name">
          Name
        </label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama kamu"
          aria-label="Your name"
          className="mt-2"
        />
      </div>

      <div>
        <label className="text-xs font-semibold text-white/70" htmlFor="email">
          Email
        </label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@domain.com"
          aria-label="Your email"
          className="mt-2"
        />
      </div>

      <div>
        <label
          className="text-xs font-semibold text-white/70"
          htmlFor="message"
        >
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tulis pesan kamu..."
          aria-label="Your message"
          className="mt-2 min-h-[120px] w-full rounded-xl border border-white/15 bg-white/5 px-3 py-3 text-sm text-pawn-text placeholder:text-white/40 focus:border-white/25 focus:bg-white/7"
        />
      </div>

      <Button
        type="submit"
        className="h-12 w-full bg-white text-black"
        disabled={disabled}
        aria-label="Send message"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </Button>

      <div aria-live="polite" className="min-h-[20px]">
        {status === "sent" && (
          <p className="text-xs font-semibold text-white/80">
            ✅ Message sent (dummy)
          </p>
        )}
      </div>
    </form>
  );
}
