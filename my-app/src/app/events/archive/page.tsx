import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Event Archive" };

export default function EventArchivePage() {
  return (
    <section className="px-6 pb-32 pt-24 lg:px-10 lg:pt-32">
      <div className="mx-auto max-w-[900px] text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">JKKNIU-SDC</p>
        <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px]">Event Archive</h1>
        <p className="mx-auto mt-6 max-w-[640px] text-[16px] leading-[1.7] text-white/70">
          The full event archive is being organized. For now, browse current and past highlights on the Events page.
        </p>
        <Link href="/events" className="mt-8 inline-block text-[14px] text-[#e63b2e] underline underline-offset-4">
          Back to Events
        </Link>
      </div>
    </section>
  );
}