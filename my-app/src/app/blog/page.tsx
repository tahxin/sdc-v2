import type { Metadata } from "next";
import { blogPosts, site } from "@/lib/site-data";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  const featured = blogPosts.find((p) => p.featured) ?? blogPosts[0];
  const rest = blogPosts.filter((p) => p.slug !== featured.slug);

  return (
    <>
      <section className="px-6 pb-16 pt-24 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">{site.name}</p>
          <h1 className="mt-4 text-[56px] font-semibold leading-none tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">Blog & News</h1>
          <p className="mt-6 max-w-[760px] text-[16px] leading-[1.7] text-white/70">
            Stories, event recaps, tutorials, and announcements from {site.name}.
          </p>
        </div>
      </section>

      <section className="px-6 pb-16 lg:px-10">
        <div className="mx-auto max-w-[1480px] border border-white/10 bg-[#111111] p-8 sm:p-10">
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#e63b2e]">{featured.category} · {featured.date}</p>
          <h2 className="mt-4 max-w-[900px] text-[32px] font-semibold tracking-[-0.03em] sm:text-[44px]">{featured.title}</h2>
          <p className="mt-5 max-w-[820px] text-[16px] leading-[1.8] text-white/68">{featured.excerpt}</p>
          <p className="mt-6 text-[13px] text-white/50">{featured.author}{featured.authorRole ? ` — ${featured.authorRole}` : ""}</p>
          <span className="mt-6 inline-block text-[13px] text-white/45">Full article coming soon</span>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto grid max-w-[1480px] gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article key={post.slug} className="border-t border-white/15 pt-5">
              <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">{post.category} · {post.date}</p>
              <h3 className="mt-3 text-[22px] font-semibold leading-[1.3] tracking-tight text-white">{post.title}</h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-white/60">{post.excerpt}</p>
              <p className="mt-4 text-[13px] text-white/45">{post.author}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 pb-28 lg:px-10">
        <div className="mx-auto max-w-[900px] border border-white/10 bg-[#111111] p-8 text-center sm:p-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e63b2e]">Newsletter</p>
          <h2 className="mt-3 text-[32px] font-semibold tracking-[-0.03em]">Stay Updated</h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] leading-[1.7] text-white/65">
            Get the latest {site.name} news, event announcements, and workshop invites delivered to your inbox.
          </p>
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row" action="#" method="post">
            <input type="email" placeholder="your@email.com" className="h-11 min-w-0 flex-1 rounded-[3px] border border-white/15 bg-white px-3 text-[14px] text-black placeholder:text-black/45" />
            <button type="submit" className="h-11 rounded-[3px] bg-[#e63b2e] px-5 text-[14px] font-medium text-white hover:bg-[#c92f24]">Subscribe</button>
          </form>
          <p className="mt-3 text-[12px] text-white/40">No spam, ever. Unsubscribe anytime.</p>
        </div>
      </section>
    </>
  );
}