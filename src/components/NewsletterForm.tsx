export function NewsletterForm() {
  return (
    <form className="mx-auto flex max-w-md flex-col gap-3">
      <input
        type="email"
        placeholder="Email Address"
        className="h-10 rounded border border-white/20 bg-white px-3 text-sm text-black"
      />
      <button
        type="submit"
        className="h-10 rounded bg-[#e63b2e] px-4 text-sm font-medium text-white"
      >
        Subscribe
      </button>
    </form>
  );
}
