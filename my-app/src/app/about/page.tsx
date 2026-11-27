import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { alumniStories, historicalLeadership, site } from "@/lib/site-data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-24 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">About the Club</p>
          <h1 className="mt-4 max-w-[900px] text-[56px] font-semibold leading-[0.95] tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">
            Building skilled, confident leaders.
          </h1>
          <p className="mt-8 max-w-[760px] text-[18px] leading-[1.7] text-white/70">
            Discover our history, our mission, and the principles that guide {site.name} — a community of student leaders at {site.fullName}.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="px-6 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[680px] lg:mx-0">
            <h2 className="text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">Our History</h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-white/70">
              Established on {site.established}, the Jatiya Kabi Kazi Nazrul Islam University Skill Development Club ({site.name}) was founded with a singular vision: to bridge the gap between academic theory and real-world corporate expectations.
            </p>
            <p className="mt-5 text-[16px] leading-[1.8] text-white/70">
              What started as a small group of passionate students has grown into a nationwide skill development movement. The club organizes workshops, inter-university competitions, seminars, and national-level events to transform students into expert, adept human resources capable of contributing their excellence anywhere in the world.
            </p>
          </div>
        </div>
        <div className="relative min-h-[360px] lg:min-h-[560px]">
          <Image
            src="/images/community-mountain.png"
            alt="A red mountain with a staircase leading to the summit"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1480px] gap-8 md:grid-cols-2">
          <div className="border border-white/10 bg-[#111111] p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Mission</p>
            <p className="mt-4 text-[18px] leading-[1.75] text-white/75">
              To make students aware of how to become a valuable resource and to provide them with specialized programs for skill development. The ultimate objective is to produce adept and expert human resources.
            </p>
          </div>
          <div className="border border-white/10 bg-[#111111] p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Vision</p>
            <p className="mt-4 text-[18px] leading-[1.75] text-white/75">
              To ignite a widespread skill development movement that begins at JKKNIU and expands across the entire country, transforming the younger generation into expert human resources dedicated to national development.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10 lg:pb-24">
        <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">Constitution</h2>
            <p className="mt-5 max-w-[720px] text-[16px] leading-[1.8] text-white/70">
              JKKNIU-SDC operates under a constitution that governs operations, elections, and member responsibilities. We believe in transparency and accountability.
            </p>
            <p className="mt-6 inline-flex rounded-[3px] border border-white/15 px-4 py-3 text-[13px] text-white/55">
              Constitution PDF: coming soon
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-[20px] font-semibold text-white">Historical Leadership</h3>
              <div className="mt-4 space-y-3">
                {historicalLeadership.map((person) => (
                  <div key={person.name} className="border-t border-white/10 pt-3">
                    <p className="text-[15px] font-medium text-white">{person.name}</p>
                    <p className="text-[13px] text-white/55">{person.note}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-[20px] font-semibold text-white">Alumni & Success Stories</h3>
              <div className="mt-4 space-y-3">
                {alumniStories.map((person) => (
                  <div key={person.name} className="border-t border-white/10 pt-3">
                    <p className="text-[15px] font-medium text-white">{person.name}</p>
                    <p className="text-[13px] text-white/55">{person.note}</p>
                  </div>
                ))}
              </div>
              <Link href="/alumni" className="mt-5 inline-block text-[13px] text-[#e63b2e] underline underline-offset-4">
                Alumni network
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}