export function NewsletterForm() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay in the loop</h2>
      <p className="text-gray-400 mb-8 text-lg">
        Get updates on new courses, community events, and design system resources.
      </p>
      <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <label htmlFor="newsletter-email" className="sr-only">
          Email Address
        </label>
        <input
          id="newsletter-email"
          type="email"
          placeholder="Email Address"
          className="flex-1 px-4 py-3 bg-[#1a1a1a] border border-gray-700 rounded text-white placeholder:text-gray-500 focus:outline-none focus:border-red-500"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-red-600 text-white font-medium rounded hover:bg-red-700 transition-colors"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}
