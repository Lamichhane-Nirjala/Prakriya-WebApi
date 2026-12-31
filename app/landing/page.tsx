"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const categories = ["All services", "Identity", "Travel", "Visa", "Permits"] as const;
type Category = (typeof categories)[number];

const services = [
  {
    title: "National identity card",
    category: "Identity",
    description: "Understand the usual steps and documents to prepare for an identity card application.",
    icon: "ID",
    keywords: "national id identity card",
  },
  {
    title: "Citizenship certificate",
    category: "Identity",
    description: "Explore a clear checklist for preparing a citizenship certificate application.",
    icon: "C",
    keywords: "citizenship certificate",
  },
  {
    title: "Passport application",
    category: "Travel",
    description: "Get oriented on the application journey, document preparation, and where to confirm details.",
    icon: "P",
    keywords: "passport travel new renewal",
  },
  {
    title: "Visitor visa",
    category: "Visa",
    description: "Start with a country-specific checklist and verify current requirements with official sources.",
    icon: "V",
    keywords: "visa visitor travel",
  },
  {
    title: "Driving licence",
    category: "Permits",
    description: "See the common stages involved in preparing for a driving licence application.",
    icon: "L",
    keywords: "driving licence license permit",
  },
  {
    title: "Work permit",
    category: "Permits",
    description: "Find a starting point for understanding work permit documents and application steps.",
    icon: "W",
    keywords: "work permit",
  },
] as const;

const faqs = [
  {
    question: "Are these guides official government instructions?",
    answer: "No. PRAKRIYA is an independent guide. Always confirm current requirements, fees, and appointments with the relevant official office.",
  },
  {
    question: "Can I find a service without creating an account?",
    answer: "Yes. You can browse and search the service guides on this page without signing in.",
  },
  {
    question: "How do I keep track of a process?",
    answer: "Create an account to keep your service journey organized. The available guidance can change, so check official sources before applying.",
  },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All services");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredServices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory =
        activeCategory === "All services" || service.category === activeCategory;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${service.title} ${service.description} ${service.keywords}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-7">
          <Link href="/" className="flex items-center gap-2.5" onClick={closeMenu}>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#234477] text-base font-black text-white">
              P
            </span>
            <span className="text-base font-extrabold tracking-[0.12em] text-[#234477] sm:text-lg">
              PRAKRIYA
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            <a href="#services" className="text-sm font-semibold text-slate-600 transition hover:text-[#234477]">
              Explore services
            </a>
            <a href="#how-it-works" className="text-sm font-semibold text-slate-600 transition hover:text-[#234477]">
              How it works
            </a>
            <a href="#faq" className="text-sm font-semibold text-slate-600 transition hover:text-[#234477]">
              FAQs
            </a>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link href="/login" className="rounded-lg px-4 py-2.5 text-sm font-bold text-[#234477] transition hover:bg-blue-50">
              Log in
            </Link>
            <Link href="/register" className="rounded-lg bg-[#234477] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#172f56]">
              Create account
            </Link>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#234477] lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className="text-xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-slate-100 bg-white px-5 py-4 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              <a href="#services" onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Explore services</a>
              <a href="#how-it-works" onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">How it works</a>
              <a href="#faq" onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">FAQs</a>
              <div className="mt-2 flex gap-2 border-t border-slate-100 pt-3">
                <Link href="/login" onClick={closeMenu} className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-center text-sm font-bold text-[#234477]">Log in</Link>
                <Link href="/register" onClick={closeMenu} className="flex-1 rounded-lg bg-[#234477] px-4 py-3 text-center text-sm font-bold text-white">Create account</Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      <section className="relative isolate overflow-hidden bg-[#172f56]">
        <div aria-hidden="true" className="absolute -right-36 -top-44 h-[32rem] w-[32rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -right-20 -top-28 h-[25rem] w-[25rem] rounded-full border border-white/10" />
        <div className="relative mx-auto grid max-w-7xl gap-7 px-4 py-10 sm:px-7 sm:py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:py-16">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-[0.1em] text-blue-100">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              A CLEARER WAY TO GET STARTED
            </p>
            <h1 className="max-w-3xl text-[2rem] font-black leading-[1.1] tracking-tight text-white sm:text-[2.5rem] md:text-[2.625rem] lg:text-[2.875rem] xl:text-[3.25rem]">
              Paperwork feels easier when you know your{" "}
              <span className="text-amber-300">next step.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100 sm:mt-5 sm:text-lg">
              Explore practical starting guides for government and visa services in Nepal. Find what to prepare, what to check, and where to confirm the latest details.
            </p>

            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-5 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl shadow-slate-950/20 sm:mt-6 sm:flex-row"
            >
              <label htmlFor="service-search" className="sr-only">Search service guides</label>
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-slate-400">
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                  id="service-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try “passport” or “identity card”"
                  className="h-12 min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
              <button type="submit" className="rounded-xl bg-[#d94a3a] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#bd382b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94a3a]">
                Find a guide
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-blue-200">
              <span className="font-semibold text-blue-100">Popular:</span>
              {["Passport", "Visa", "Citizenship"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setQuery(item);
                    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="rounded-full border border-white/20 px-3 py-1.5 transition hover:border-white/50 hover:bg-white/10"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl border border-white/15 bg-white/[0.08] p-4 text-white shadow-2xl shadow-slate-950/20 backdrop-blur-sm sm:p-5 xl:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-amber-300">Your preparation checklist</p>
                <h2 className="mt-1.5 text-xl font-bold sm:text-2xl">Start with the essentials</h2>
              </div>
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-300 text-lg font-black text-[#172f56]">✓</span>
            </div>
            <ol className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
              {[
                ["01", "Choose a service", "Search for the process you need."],
                ["02", "Review the checklist", "Make a note of documents and steps."],
                ["03", "Confirm with the source", "Check current details with the official office."],
              ].map(([number, title, description]) => (
                <li key={number} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 text-xs font-bold text-amber-200">{number}</span>
                  <div>
                    <h3 className="text-sm font-bold">{title}</h3>
                    <p className="mt-1 text-[13px] leading-5 text-blue-100">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="#services" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-300 transition hover:text-amber-200 sm:mt-6">
              Browse service guides <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-7 sm:py-16">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#d94a3a]">Explore the library</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#234477] sm:text-4xl">Which step are you taking?</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">Browse practical guides to help you plan. Use the filters or search by service name.</p>
          </div>
          <span className="text-sm font-semibold text-slate-500" aria-live="polite">
            {filteredServices.length} {filteredServices.length === 1 ? "guide" : "guides"} available
          </span>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter guides by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234477] ${
                activeCategory === category
                  ? "border-[#234477] bg-[#234477] text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-[#234477]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredServices.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <article key={service.title} className="group flex min-h-56 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-sm font-black text-[#234477] transition group-hover:bg-[#234477] group-hover:text-white">{service.icon}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{service.category}</span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#234477]">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{service.description}</p>
                <Link href="/register" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#234477] hover:text-[#d94a3a]">
                  Start preparing <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="text-lg font-bold text-[#234477]">No guides match that search yet.</p>
            <p className="mt-2 text-sm text-slate-500">Try another phrase or clear your filters.</p>
            <button type="button" onClick={() => { setQuery(""); setActiveCategory("All services"); }} className="mt-5 rounded-lg bg-[#234477] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#172f56]">
              Clear search and filters
            </button>
          </div>
        )}
      </section>

      <section id="how-it-works" className="scroll-mt-24 border-y border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-7">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#d94a3a]">A little structure goes a long way</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#234477] sm:text-4xl">From question to checklist</h2>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Find your service", "Search by name or browse a category."],
              ["02", "Understand the steps", "Use the guide to organize what to do next."],
              ["03", "Prepare your documents", "Build your own checklist before you go."],
              ["04", "Verify and apply", "Confirm the latest details with the official source."],
            ].map(([number, title, description]) => (
              <article key={number} className="rounded-2xl bg-[#f7f8fa] p-6">
                <span className="text-sm font-black text-[#d94a3a]">{number}</span>
                <h3 className="mt-3 font-extrabold text-[#234477]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mx-auto max-w-4xl px-4 py-14 sm:px-7 sm:py-16">
        <p className="text-center text-xs font-extrabold uppercase tracking-[0.16em] text-[#d94a3a]">Good to know</p>
        <h2 className="mt-2 text-center text-3xl font-black tracking-tight text-[#234477]">Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-800 marker:content-none">
                {faq.question}
                <span aria-hidden="true" className="text-xl font-normal text-[#234477] transition group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-3xl pt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#234477] px-5 py-14 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-amber-300">Make your next move with confidence</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">Keep your service journey organized.</h2>
          </div>
          <Link href="/register" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-amber-300 px-6 py-3.5 text-sm font-extrabold text-[#172f56] transition hover:bg-amber-200">
            Create a free account <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>
      </section>

      <footer className="bg-[#172f56] px-5 py-8 text-blue-100 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="font-extrabold tracking-[0.12em] text-white">PRAKRIYA</Link>
            <p className="mt-2 max-w-2xl text-xs leading-5 text-blue-200">
              An independent information platform, not affiliated with any government authority. Confirm current requirements with the relevant official office.
            </p>
          </div>
          <div className="flex gap-5 text-sm font-semibold">
            <Link href="/login" className="hover:text-white">Log in</Link>
            <Link href="/register" className="hover:text-white">Register</Link>
            <Link href="/forget-password" className="hover:text-white">Password help</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
