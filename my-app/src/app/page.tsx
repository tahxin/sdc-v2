import Image from "next/image";
import Link from "next/link";
import {
  galleryHighlights,
  homeEventPreview,
  homeFeatures,
  homeStats,
  partnerOrganizations,
  site,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex min-h-[440px] items-center bg-[#e63b2e] px-8 py-16 sm:px-12 lg:min-h-[560px] lg:px-16">
          <div className="max-w-[640px]">
            <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/85">
              {site.name}
            </p>
            <h1 className="text-[42px] font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-[56px] lg:text-[64px]">
              Time to Move.
            </h1>
            <p className="mt-6 max-w-[560px] text-[17px] leading-[1.6] text-white/92 sm:text-[19px]">
              Established on {site.established}, at Jatiya Kabi Kazi Nazrul Islam University. Our core focus is
              transforming students into expert, adept human resources capable of contributing their excellence
              anywhere in the world.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/membership" className="rounded-[3px] bg-white px-5 py-3 text-[14px] font-medium text-[#e63b2e] transition-opacity hover:opacity-90">
                Apply for Membership
              </Link>
              <Link href="/events" className="rounded-[3px] border border-white/70 px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-white/10">
                Browse Events
              </Link>
            </div>
          </div>
        </div>
        <div className="relative min-h-[320px] lg:min-h-[560px]">
          <Image
            src="/images/campus-dark.png"
            alt="JKKNIU-SDC hero visual"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="border-b border-white/10 px-6 py-10 lg:px-10">
        <div className="mx-auto grid max-w-[1480px] grid-cols-2 gap-8 md:grid-cols-4">
          {homeStats.map((stat) => (
            <div key={stat.label}>
              <p className="text-[34px] font-semibold tracking-[-0.03em] text-white sm:text-[40px]">{stat.value}</p>
              <p className="mt-1 text-[13px] text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1480px]">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">What We Do</p>
              <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.03em] sm:text-[42px]">Everything you need to grow.</h2>
            </div>
            <Link href="/about" className="text-[13px] text-white underline decoration-1 underline-offset-4 hover:opacity-75">
              About JKKNIU-SDC
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {homeFeatures.map((feature) => (
              <div key={feature.title} className="border-t border-white/15 pt-5">
                <h3 className="text-[20px] font-semibold tracking-tight text-white">{feature.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1480px]">
          <div className="mb-12 flex items-baseline justify-between gap-6">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Events</p>
              <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.03em] sm:text-[42px]">Experiences that matter.</h2>
            </div>
            <Link href="/events" className="shrink-0 text-[13px] text-white underline decoration-1 underline-offset-4 hover:opacity-75">
              All events
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
            {homeEventPreview.map((event) => (
              <article key={event.title} className="border border-white/10 bg-[#111111] p-6">
                <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.12em] text-white/55">
                  <span>{event.status}</span>
                  <span aria-hidden="true">•</span>
                  <span>{event.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{event.category}</span>
                </div>
                <h3 className="mt-4 text-[24px] font-semibold tracking-tight text-white">{event.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-white/60">{event.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-black lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Corporate Network</p>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-[34px] font-semibold tracking-[-0.03em] sm:text-[42px]">Trusted by top organizations.</h2>
              <p className="mt-4 max-w-[760px] text-[15px] leading-[1.7] text-black/65">
                We have proudly collaborated with major organizations to pave the way for youth skill development, research, and innovation.
              </p>
            </div>
            <Link href="/partners" className="text-[13px] font-medium text-[#e63b2e] underline underline-offset-4">
              Partner with us
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {partnerOrganizations.map((org) => (
              <div key={org} className="flex min-h-[88px] items-center justify-center border border-black/10 px-4 text-center text-[13px] font-medium text-black/75">
                {org}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Moments</p>
          <h2 className="mt-3 text-[34px] font-semibold tracking-[-0.03em] sm:text-[42px]">Latest Highlights</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {galleryHighlights.map((item) => (
              <div key={item.src} className="relative aspect-[4/5] overflow-hidden bg-[#141414]">
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-32 pt-16 text-center lg:px-10 lg:pt-24">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Join the Club</p>
        <h2 className="mt-4 text-[46px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[60px] lg:text-[76px]">
          Your next opportunity starts here.
        </h2>
        <p className="mx-auto mt-7 max-w-[880px] text-[19px] leading-[1.5] text-white/75 sm:text-[22px]">
          Become part of a passionate community shaping the future of technology, leadership, and innovation at JKKNIU.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/membership" className="rounded-[3px] bg-[#e63b2e] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#c92f24]">
            Apply Now
          </Link>
          <Link href="/about" className="rounded-[3px] border border-white/25 px-6 py-3 text-[14px] font-medium text-white hover:bg-white/5">
            Learn more
          </Link>
        </div>
      </section>
    </>
  );
}