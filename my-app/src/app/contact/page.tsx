import type { Metadata } from "next";
import { site, socialLinks } from "@/lib/site-data";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-24 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Contact Us</p>
          <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">Get in Touch</h1>
          <p className="mt-6 max-w-[760px] text-[16px] leading-[1.7] text-white/70">
            Have a question, idea, or just want to say hello? We would love to hear from you. Reach out to the {site.name} team and we will get back to you as soon as possible.
          </p>
        </div>
      </section>

      <section className="px-6 pb-28 lg:px-10">
        <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="border border-white/10 bg-[#111111] p-8 sm:p-10">
            <h2 className="text-[28px] font-semibold tracking-tight">Send Us a Message</h2>
            <form className="mt-8 grid gap-4" action="#" method="post">
              <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="Your full name" name="name" />
              <input className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" placeholder="you@example.com" type="email" name="email" />
              <select className="h-11 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black" name="subject" defaultValue="">
                <option value="" disabled>Select a subject...</option>
                <option>General Inquiry</option>
                <option>Partnership</option>
                <option>Membership</option>
                <option>Media / Press</option>
                <option>Other</option>
              </select>
              <textarea className="min-h-36 rounded-[3px] border border-white/15 bg-white px-3 py-3 text-[14px] text-black placeholder:text-black/45" placeholder="Write your message here..." name="message" />
              <button type="submit" className="h-11 rounded-[3px] bg-[#e63b2e] px-5 text-[14px] font-medium text-white hover:bg-[#c92f24]">Send Message</button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="border border-white/10 bg-[#111111] p-8">
              <h2 className="text-[24px] font-semibold tracking-tight">Contact Information</h2>
              <dl className="mt-6 space-y-5 text-[14px]">
                <div><dt className="text-white/45">Location</dt><dd className="mt-1 leading-[1.7] text-white/80">{site.location}</dd></div>
                <div><dt className="text-white/45">Email</dt><dd className="mt-1"><a href={`mailto:${site.email}`} className="text-white/80 underline underline-offset-4">{site.email}</a></dd></div>
                <div><dt className="text-white/45">Phone</dt><dd className="mt-1 text-white/80">{site.phone}</dd></div>
                <div><dt className="text-white/45">Office Hours</dt><dd className="mt-1 text-white/80">{site.officeHours}</dd></div>
              </dl>
              <div className="mt-6 flex gap-4">
                {socialLinks.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="text-[13px] text-[#e63b2e] underline underline-offset-4">{social.label}</a>
                ))}
              </div>
            </div>
            <div className="border border-white/10 bg-[#111111] p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Our Location</p>
              <h2 className="mt-3 text-[24px] font-semibold tracking-tight">Find Us</h2>
              <div className="mt-6 flex min-h-[220px] items-center justify-center border border-dashed border-white/15 bg-black/20 px-6 text-center">
                <p className="text-[14px] leading-[1.7] text-white/55">JKKNIU Campus, Trishal<br />Mymensingh-2220, Bangladesh</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}