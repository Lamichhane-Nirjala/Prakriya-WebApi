
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#234477] font-bold text-white">
            P
          </div>
          <span className="text-xl font-extrabold tracking-wide text-[#234477]">
            PRAKRIYA
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>
          <Link href="/#categories" className="hover:text-blue-700">
            Services
          </Link>
          <Link href="/#how-it-works" className="hover:text-blue-700">
            How It Works
          </Link>
          <Link href="/dashboard" className="hover:text-blue-700">
            Dashboard
          </Link>
        </div>

        {/* Authentication Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-[#234477] transition hover:bg-blue-50"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-[#234477] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#172f56]"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </nav>
  );
}
