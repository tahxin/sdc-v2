import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site-data";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label={`${site.name} home`}
    >
      <Image
        src={site.logo}
        alt={site.name}
        width={44}
        height={44}
        className="h-11 w-11 object-contain"
        priority
      />
      <span className="text-[11px] font-semibold uppercase leading-[1.15] tracking-[0.14em] text-white">
        JKKNIU
        <br />
        SDC
      </span>
    </Link>
  );
}