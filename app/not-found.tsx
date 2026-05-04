import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
        404
      </p>
      <h1 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-black/60">
        The page you’re looking for doesn’t exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-white hover:bg-black/90"
      >
        Back home
      </Link>
    </div>
  );
}
