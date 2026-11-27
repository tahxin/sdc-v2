import type { Metadata } from "next";
import Image from "next/image";
import { galleryItems, site } from "@/lib/site-data";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  const years = ["All", ...Array.from(new Set(galleryItems.map((item) => item.year))).toSorted((a, b) => b.localeCompare(a))];

  return (
    <>
      <section className="px-6 pb-16 pt-24 text-center lg:px-10 lg:pt-32">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">{site.name}</p>
        <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">Gallery</h1>
        <p className="mx-auto mt-6 max-w-[720px] text-[16px] leading-[1.7] text-white/70">Moments from our events and activities.</p>
      </section>

      <section className="px-6 pb-28 lg:px-10">
        <div className="mx-auto max-w-[1480px]">
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {years.map((year) => (
              <span key={year} className={`rounded-full border px-4 py-2 text-[12px] ${year === "All" ? "border-[#e63b2e] bg-[#e63b2e]/10 text-white" : "border-white/15 text-white/65"}`}>
                {year}
              </span>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <article key={item.id} className="group overflow-hidden border border-white/10 bg-[#111111]">
                <div className="relative aspect-[4/4.5] bg-[#141414]">
                  {item.image ? (
                    <Image src={item.image} alt={item.label} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#2a2a2a] to-[#111111]">
                      <span className="text-[28px] font-semibold tracking-[0.2em] text-white/15">SDC</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">{item.year}</p>
                  <h2 className="mt-1 text-[16px] font-medium text-white">{item.label}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}