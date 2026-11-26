import Image from "next/image";
import { CourseCard } from "@/components/CourseCard";
import { SectionHeader } from "@/components/SectionHeader";
import { NewsletterForm } from "@/components/NewsletterForm";

export default function Home() {
  const featuredCourses = [
    {
      image: "https://placehold.co/800x480/1f2937/ffffff?text=Design+Systems",
      title: "Make Design Systems People Want to Use",
      description:
        "A 12-episode video course to help managers, directors, and practitioners understand design systems as a software product.",
      buttonText: "Learn More",
      buttonLink: "/courses/make-design-systems-people-want-to-use",
    },
    {
      image: "https://placehold.co/800x480/1f2937/ffffff?text=Email+Course",
      title: "Design System Email Course",
      description:
        "Level up your knowledge of design systems, one email at a time. Starts whenever you're ready.",
      buttonText: "Learn More",
      buttonLink: "/courses/email-course",
    },
    {
      image: "https://placehold.co/800x480/1f2937/ffffff?text=Inclusive+Design",
      title: "Including Everyone in Design Systems",
      description:
        "Let's face it: design systems often focus on engineers. Where does that leave designers, product managers, strategists, and everyone else?",
      buttonText: "Learn More",
      buttonLink: "/courses/including-everyone",
    },
    {
      image: "https://placehold.co/800x480/1f2937/ffffff?text=Design+Tokens",
      title: "Design Tokens that Win Friends and Influence People",
      description:
        "Design tokens are the building blocks of a design system — the keys to unlocking consistency, scalability, and maintainability.",
      buttonText: "Learn More",
      buttonLink: "/courses/design-tokens",
    },
    {
      image: "https://placehold.co/800x480/1f2937/ffffff?text=Product+Ownership",
      title: "Product Ownership for Design Systems",
      description:
        "Product ownership is the bridge between design and development. Learn what needs to be built, why, and how to prioritize it.",
      buttonText: "Learn More",
      buttonLink: "/courses/product-ownership",
    },
    {
      image: "https://placehold.co/800x480/1f2937/ffffff?text=Team+of+One",
      title: "Design System Team of One",
      description:
        "Design system work is often done by a single person. Learn how to make it successful when you're the only one.",
      buttonText: "Learn More",
      buttonLink: "/courses/team-of-one",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0c0c0c] text-white">
      <section className="relative min-h-[560px] flex items-center overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0">
          <Image
            src="https://placehold.co/1600x900/991b1b/ffffff?text=Design+System+University"
            alt="Design System University campus illustration"
            fill
            priority
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0c0c] via-[#0c0c0c]/80 to-[#0c0c0c]/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
          <p className="text-red-500 font-semibold tracking-[0.2em] uppercase text-sm mb-5">
            Opening June 5, 2023
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight max-w-4xl leading-[1.05]">
            Design System
            <br />
            University
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed">
            Curriculum &amp; community to support how you design at scale.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <SectionHeader title="Featured Courses" linkText="See all courses" link="/courses" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {featuredCourses.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-[#111111] border-y border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-5 tracking-tight">Join the Community</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-6 leading-relaxed">
              Participate in facilitated weekly prompts, monthly guest talks, and open working sessions
              to level up your design system knowledge.
            </p>
            <a href="/community" className="text-red-500 hover:text-red-400 font-medium inline-flex items-center gap-2">
              Learn more about the DSU community →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Raquel Breitenitz", role: "Senior Design System Engineer" },
              { name: "Meredith Black", role: "Design System Consultant" },
              { name: "John LePore", role: "Product Manager" },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-28 h-28 mx-auto mb-5 rounded-full overflow-hidden bg-gray-800 border border-gray-700">
                  <Image
                    src={`https://placehold.co/256x256/374151/ffffff?text=${encodeURIComponent(member.name.split(" ")[0])}`}
                    alt={member.name}
                    width={112}
                    height={112}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                <p className="text-gray-400 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <NewsletterForm />
      </section>

      <footer className="bg-[#0a0a0a] border-t border-gray-800 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-xl font-bold mb-4">Design System University</h3>
            <p className="text-gray-400 mb-5 text-sm leading-relaxed">
              Curriculum &amp; community to support how you design at scale.
            </p>
            <a href="/about" className="text-red-500 hover:text-red-400 font-medium text-sm">
              Become a member →
            </a>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/community" className="hover:text-white transition-colors">Community</a></li>
              <li><a href="/courses" className="hover:text-white transition-colors">Courses</a></li>
              <li><a href="/templates" className="hover:text-white transition-colors">Templates</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200 text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="/glossary" className="hover:text-white transition-colors">Glossary</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200 text-sm uppercase tracking-wider">Subscribe</h4>
            <form className="flex flex-col gap-3">
              <label htmlFor="footer-email" className="sr-only">Email Address</label>
              <input
                id="footer-email"
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2.5 bg-[#1a1a1a] border border-gray-700 rounded text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-red-500"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 bg-red-600 text-white font-medium rounded hover:bg-red-700 transition-colors text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-14 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© 2023 Design System University. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
