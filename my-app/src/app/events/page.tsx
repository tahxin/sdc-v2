import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { events, site } from "@/lib/site-data";

export const metadata: Metadata = { title: "Events" };

function EventCard({ event }: { event: (typeof events)[number] }) {
  return (
    <article className="border border-white/10 bg-[#111111]">
      {event.image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
          <Image src={event.image} alt={event.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      ) : (
        <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-[#1f1f1f] to-[#111111] px-6 text-center">
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/35">{site.name} Event</span>
        </div>
      )}
      <div className="p-6">
        <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.12em] text-white/50">
          <span>{event.category}</span>
          <span aria-hidden="true">•</span>
          <span>{event.date}</span>
        </div>
        <h3 className="mt-4 text-[24px] font-semibold tracking-tight text-white">{event.title}</h3>
        <p className="mt-2 text-[13px] text-white/55">{event.location} · {event.attendees}</p>
        <p className="mt-4 text-[14px] leading-[1.7] text-white/65">{event.description}</p>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  return (
    <>
      <section className="px-6 pb-16 pt-24 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">What We're Up To</p>
          <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">Events & Programs</h1>
          <p className="mt-6 max-w-[760px] text-[16px] leading-[1.7] text-white/70">
            From national summits to intensive workshops — {site.name} runs year-round programs that challenge, connect, and elevate our community.
          </p>
          <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div><p className="text-[32px] font-semibold">{upcoming.length}</p><p className="text-[13px] text-white/55">Upcoming Events</p></div>
            <div><p className="text-[32px] font-semibold">1,000+</p><p className="text-[13px] text-white/55">Total Attendees</p></div>
            <div><p className="text-[32px] font-semibold">30+</p><p className="text-[13px] text-white/55">Events Hosted</p></div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-[1480px]">
          <h2 className="mb-8 text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">Upcoming</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {upcoming.map((event) => <EventCard key={event.id} event={event} />)}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-[1480px]">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">Past Events</h2>
            <Link href="/events/archive" className="text-[13px] text-white/70 underline underline-offset-4 hover:text-white">Browse archive</Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {past.map((event) => <EventCard key={event.id} event={event} />)}
          </div>
        </div>
      </section>

      <section className="bg-[#e63b2e] px-6 py-20 text-center lg:px-10 lg:py-24">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/85">Partner With Us</p>
        <h2 className="mt-4 text-[36px] font-semibold tracking-[-0.03em] text-white sm:text-[48px]">Want to host an event?</h2>
        <p className="mx-auto mt-5 max-w-[760px] text-[16px] leading-[1.7] text-white/90">
          We partner with organizations, companies, and universities to co-host impactful programs. Reach out and let's build something great together.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/contact" className="rounded-[3px] bg-white px-5 py-3 text-[14px] font-medium text-[#e63b2e]">Get in Touch</Link>
          <Link href="/about" className="rounded-[3px] border border-white/70 px-5 py-3 text-[14px] font-medium text-white">Learn About Us</Link>
        </div>
      </section>
    </>
  );
}