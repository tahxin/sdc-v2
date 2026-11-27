import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <section className="px-6 pb-32 pt-24 lg:px-10 lg:pt-32">
      <div className="mx-auto max-w-[900px]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">JKKNIU-SDC</p>
        <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px]">Privacy Policy</h1>
        <p className="mt-8 max-w-[720px] text-[16px] leading-[1.8] text-white/70">
          This privacy policy page is a placeholder for the content-first JKKNIU-SDC website. Before publishing, add the official privacy policy covering data collection, form submissions, communications, and user rights.
        </p>
      </div>
    </section>
  );
}