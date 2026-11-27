import type { Metadata } from "next";
import { membershipBenefits, membershipFaq, membershipTiers, site } from "@/lib/site-data";

export const metadata: Metadata = { title: "Membership" };

export default function MembershipPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-24 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Membership</p>
          <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">Join {site.name}</h1>
          <p className="mt-6 max-w-[760px] text-[16px] leading-[1.7] text-white/70">
            Become part of a passionate community of students, innovators, and leaders shaping the future at Jatiya Kabi Kazi Nazrul Islam University.
          </p>
          <div className="mt-8 flex gap-4">
            <a href="#apply" className="rounded-[3px] bg-[#e63b2e] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#c92f24]">Apply Now</a>
            <a href="#tiers" className="rounded-[3px] border border-white/25 px-5 py-3 text-[14px] font-medium text-white hover:bg-white/5">View Tiers</a>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto grid max-w-[1480px] gap-6 md:grid-cols-2 lg:grid-cols-4">
          {membershipBenefits.map((benefit) => (
            <div key={benefit.title} className="border border-white/10 bg-[#111111] p-6">
              <h2 className="text-[20px] font-semibold tracking-tight text-white">{benefit.title}</h2>
              <p className="mt-3 text-[14px] leading-[1.7] text-white/60">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="tiers" className="px-6 pb-20 lg:px-10">
        <div className="mx-auto grid max-w-[1480px] gap-8 md:grid-cols-2">
          {membershipTiers.map((tier) => (
            <div key={tier.name} className={`border p-8 ${tier.featured ? "border-[#e63b2e] bg-[#141414]" : "border-white/10 bg-[#111111]"}`}>
              <div className="flex items-center justify-between gap-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">{tier.label}</p>
                {tier.featured && <span className="rounded-full bg-[#e63b2e]/15 px-3 py-1 text-[11px] text-[#ff766d]">Most Sought</span>}
              </div>
              <h2 className="mt-4 text-[30px] font-semibold tracking-tight">{tier.name}</h2>
              <p className="mt-1 text-[15px] text-white/55">{tier.price}</p>
              <p className="mt-4 text-[14px] text-white/65">{tier.description}</p>
              <ul className="mt-6 space-y-3 text-[14px] text-white/75">
                {tier.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3"><span className="mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#e63b2e]" />{benefit}</li>
                ))}
              </ul>
              <a href="#apply" className="mt-8 inline-flex rounded-[3px] bg-[#e63b2e] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#c92f24]">{tier.cta}</a>
            </div>
          ))}
        </div>
      </section>

      <section id="apply" className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-[900px] border border-white/10 bg-[#111111] p-8 sm:p-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Application Form</p>
          <h2 className="mt-3 text-[32px] font-semibold tracking-[-0.03em]">Apply for Membership</h2>
          <p className="mt-4 text-[15px] text-white/65">Fill in the form below and our team will get back to you within 7 working days.</p>
          <form className="mt-8 grid gap-4" action="#" method="post">
            <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="Full Name" name="name" required />
            <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="Student ID" name="studentId" required />
            <select className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black" name="department" required defaultValue="">
              <option value="" disabled>Select Department</option>
              <option>Computer Science & Engineering</option>
              <option>Electrical & Electronic Engineering</option>
              <option>Mathematics</option>
              <option>Physics</option>
              <option>Chemistry</option>
              <option>English</option>
              <option>Economics</option>
              <option>Other</option>
            </select>
            <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="Email Address" type="email" name="email" required />
            <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="Phone Number" type="tel" name="phone" required />
            <textarea className="min-h-32 rounded-[3px] border border-white/15 bg-white px-3 py-3 text-[14px] text-black placeholder:text-black/45" placeholder="Why do you want to join JKKNIU-SDC?" name="motivation" required />
            <fieldset className="space-y-2 text-[14px] text-white/80">
              <legend className="mb-2 text-white/60">Membership Type</legend>
              <label className="flex gap-2"><input type="radio" name="type" defaultChecked /> General Member</label>
              <label className="flex gap-2"><input type="radio" name="type" /> Executive Member (by selection)</label>
            </fieldset>
            <button type="submit" className="h-11 rounded-[3px] bg-[#e63b2e] px-5 text-[14px] font-medium text-white hover:bg-[#c92f24]">Submit Application</button>
          </form>
        </div>
      </section>

      <section className="px-6 pb-28 lg:px-10">
        <div className="mx-auto max-w-[900px]">
          <h2 className="text-[32px] font-semibold tracking-[-0.03em]">FAQ</h2>
          <div className="mt-8 space-y-4">
            {membershipFaq.map((item) => (
              <details key={item.question} className="border border-white/10 bg-[#111111] p-5">
                <summary className="cursor-pointer text-[16px] font-medium text-white">{item.question}</summary>
                <p className="mt-3 text-[14px] leading-[1.7] text-white/65">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}