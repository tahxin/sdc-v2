import Link from "next/link";
import { nav } from "@/lib/site-data";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="w-full border-b border-white/10 bg-[#0a0a0a]">
      <div className="mx-auto flex h-[86px] max-w-[1480px] items-center justify-between gap-6 px-6 lg:px-10">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] text-white/90 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex lg:hidden">
          <details className="relative">
            <summary className="cursor-pointer list-none text-[13px] text-white/90 hover:text-white">
              Menu
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-full z-50 mt-3 flex min-w-48 flex-col gap-2 rounded-md border border-white/10 bg-[#111111] p-4 shadow-xl"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[13px] text-white/85 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
        <Link
          href="/membership"
          className="hidden rounded-[3px] bg-[#e63b2e] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#c92f24] md:inline-flex"
        >
          Join Now
        </Link>
      </div>
      <nav
        className="flex gap-4 overflow-x-auto border-t border-white/10 px-6 py-3 md:hidden"
        aria-label="Mobile navigation"
      >
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 text-[12px] text-white/85 transition-colors hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}