import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#234477] font-bold text-white">
              P
            </span>
            <span className="text-xl font-extrabold tracking-wide text-[#234477]">
              PRAKRIYA
            </span>
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#234477]"
          >
            Login
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-3xl font-bold text-[#234477]">Dashboard</h1>
        <p className="mt-2 text-slate-500">
          Your saved services and application checklists will appear here.
        </p>
      </section>
    </main>
  );
}