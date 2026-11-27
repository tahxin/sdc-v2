import type { Metadata } from "next";
import { partnerBenefits, partnerTiers, site } from "@/lib/site-data";

export const metadata: Metadata = { title: "Partners" };

export default function PartnersPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-24 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Industry Collaboration</p>
          <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">Partners & Sponsors</h1>
          <p className="mt-6 max-w-[760px] text-[16px] leading-[1.7] text-white/70">
            We collaborate with leading companies and organizations to bring real-world opportunities to our students. Together, we build a stronger ecosystem around {site.name}.
          </p>
          <a href="#become-partner" className="mt-8 inline-flex rounded-[3px] bg-[#e63b2e] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#c92f24]">
            Become a Partner
          </a>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-[1480px] space-y-10">
          {partnerTiers.map((tier) => (
            <div key={tier.tier} className="border border-white/10 bg-[#111111] p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">{tier.tier}</p>
                  <h2 className="mt-2 text-[28px] font-semibold tracking-tight">{tier.tier} Partners</h2>
                </div>
                <p className="max-w-[520px] text-[14px] text-white/55">{tier.description}</p>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tier.partners.map((partner) => (
                  <div key={partner} className="flex min-h-[88px] items-center justify-center border border-white/10 bg-black/20 px-4 text-center text-[14px] font-medium text-white/80">
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-[1480px]">
          <h2 className="text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">Why Partner With Us?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {partnerBenefits.map((benefit) => (
              <div key={benefit.title} className="border-t border-white/15 pt-5">
                <h3 className="text-[20px] font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-white/60">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="become-partner" className="px-6 pb-28 lg:px-10">
        <div className="mx-auto max-w-[900px] border border-white/10 bg-[#111111] p-8 sm:p-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Partnership Enquiry</p>
          <h2 className="mt-3 text-[32px] font-semibold tracking-[-0.03em]">Become a Partner</h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-white/65">Fill out the form below and our partnership team will get back to you within 2 business days.</p>
          <form className="mt-8 grid gap-4" action="#" method="post">
            <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="Full name" name="name" />
            <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="Company name" name="company" />
            <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="you@company.com" type="email" name="email" />
            <textarea className="min-h-32 rounded-[3px] border border-white/15 bg-white px-3 py-3 text-[14px] text-black placeholder:text-black/45" placeholder="Tell us about your partnership goals..." name="message" />
            <button type="submit" className="h-11 rounded-[3px] bg-[#e63b2e] px-5 text-[14px] font-medium text-white hover:bg-[#c92f24]">Submit Enquiry</button>
          </form>
        </div>
      </section>
    </>
  );
}