export default function AccountPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <div className="border-b border-black/10 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
          Account
        </p>
        <h1 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
          Profile
        </h1>
        <p className="mt-2 text-sm text-black/60">
          Placeholder account page (no auth).
        </p>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
        <section className="rounded-2xl border border-black/10 bg-white p-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
            Details
          </h2>

          <div className="mt-6 space-y-4 text-sm text-black/70">
            <div className="flex items-center justify-between gap-6 border-b border-black/10 pb-3">
              <span>Name</span>
              <span className="font-semibold text-black">
                Pranaja (placeholder)
              </span>
            </div>
            <div className="flex items-center justify-between gap-6 border-b border-black/10 pb-3">
              <span>Email</span>
              <span className="font-semibold text-black">prana@email.com</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>Address</span>
              <span className="font-semibold text-black">
                Jakarta, ID (placeholder)
              </span>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-black/10 bg-white p-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/70">
            Order History
          </h2>

          <div className="mt-6 space-y-4">
            {[
              { id: "ORD-1021", date: "2026-01-01", status: "Delivered" },
              { id: "ORD-1014", date: "2025-12-18", status: "Shipped" },
              { id: "ORD-1002", date: "2025-11-22", status: "Paid" },
            ].map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between gap-6 border-b border-black/10 pb-3 text-sm"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black">
                    {o.id}
                  </p>
                  <p className="mt-1 text-black/60">{o.date}</p>
                </div>
                <p className="text-black/70">{o.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
