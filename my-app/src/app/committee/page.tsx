import type { Metadata } from "next";
import { currentCommittee, previousCommittee, site } from "@/lib/site-data";

export const metadata: Metadata = { title: "Committee" };

function MemberCard({ name, role }: { name: string; role: string }) {
  return (
    <article className="border border-white/10 bg-[#111111] p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e63b2e]/15 text-[14px] font-semibold text-[#e63b2e]">
        {name
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")}
      </div>
      <h3 className="mt-5 text-[20px] font-semibold tracking-tight text-white">{name}</h3>
      <p className="mt-2 text-[14px] text-white/60">{role}</p>
    </article>
  );
}

export default function CommitteePage() {
  return (
    <>
      <section className="px-6 pb-16 pt-24 text-center lg:px-10 lg:pt-32">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">{site.name}</p>
        <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">
          Executive Committee
        </h1>
        <p className="mx-auto mt-6 max-w-[720px] text-[16px] leading-[1.7] text-white/70">
          Meet the dedicated student leaders driving {site.name} forward.
        </p>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-[1480px]">
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">Current Committee</h2>
            <p className="text-[13px] uppercase tracking-[0.12em] text-white/45">2026–2027 Session</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {currentCommittee.map((member) => (
              <MemberCard key={`${member.name}-${member.role}`} name={member.name} role={member.role} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-28 lg:px-10">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Historical Archive</p>
          <h2 className="mt-3 text-[32px] font-semibold tracking-[-0.03em] sm:text-[40px]">Previous Committees</h2>
          <div className="mt-10 border border-white/10 bg-[#111111]">
            <div className="border-b border-white/10 px-6 py-4 text-[13px] uppercase tracking-[0.12em] text-white/45">
              2025–2026
            </div>
            <div className="grid md:grid-cols-2">
              {previousCommittee.map((member) => (
                <div key={`${member.name}-${member.role}`} className="border-b border-white/10 px-6 py-4 last:border-b-0 md:odd:border-r">
                  <p className="text-[15px] font-medium text-white">{member.name}</p>
                  <p className="text-[13px] text-white/55">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}