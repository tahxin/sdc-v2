import Link from "next/link";
import { footerConnect, footerExplore, site, socialLinks } from "@/lib/site-data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-6 pb-10 pt-24 lg:px-10">
      <div className="mx-auto max-w-[1480px]">
        <div className="grid gap-14 md:grid-cols-[1.3fr_0.7fr_0.7fr_1fr]">
          <div>
            <p className="max-w-[520px] text-[24px] font-medium leading-[1.2] tracking-tight text-white md:text-[28px]">
              {site.name} empowers students through innovation, leadership, and collaboration.
            </p>
            <Link
              href="/membership"
              className="mt-4 inline-block text-[24px] font-medium leading-tight tracking-tight text-[#e63b2e] underline decoration-1 underline-offset-4 md:text-[28px]"
            >
              Join the club.
            </Link>
          </div>

          <div>
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">Explore</p>
            <nav className="flex flex-col gap-3" aria-label="Footer explore navigation">
              {footerExplore.map((item) => (
                <Link key={item.href} href={item.href} className="text-[14px] text-white/85 transition-colors hover:text-white">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">Connect</p>
            <nav className="flex flex-col gap-3" aria-label="Footer connect navigation">
              {footerConnect.map((item) => (
                <Link key={item.href} href={item.href} className="text-[14px] text-white/85 transition-colors hover:text-white">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50">Contact</p>
            <p className="max-w-[320px] text-[14px] leading-[1.7] text-white/70">{site.location}</p>
            <a href={`mailto:${site.email}`} className="mt-3 block text-[14px] text-white/85 underline underline-offset-4 hover:text-white">
              {site.email}
            </a>
            <p className="mt-2 text-[14px] text-white/70">{site.phone}</p>
            <div className="mt-5 flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[13px] text-white/75 underline underline-offset-4 transition-colors hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-white/45">
            <Link href="/privacy" className="hover:text-white/80">Privacy</Link>
            <Link href="/terms" className="hover:text-white/80">Terms</Link>
            <span>© 2026 {site.name}. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}