export default function Hero() {
  return (
    <div className="flex-1 flex items-center justify-center px-6 py-20 text-center">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-zinc-200 backdrop-blur-sm mb-6">
          House Hunting Service
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-tight mb-6">
          Let Us Do the <span className="italic font-normal">House Hunting.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-300 leading-relaxed mb-8">
          Too busy to search, visit and verify properties? We&apos;ve got you. Sit
          back, relax, and let White Light Realty find the perfect home for you
          &mdash; faster, easier, smarter.
        </p>

        <div className="flex flex-col items-center gap-5">
          <a
            href="#brief"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.15em] text-black uppercase hover:bg-zinc-200 transition"
          >
            <span>Book a House Hunt</span>
            <span aria-hidden="true">&rarr;</span>
          </a>

          <p className="text-xs sm:text-sm text-zinc-400">
            Trusted by <span className="text-white font-medium">1,000+</span>{' '}
            clients across Lagos and beyond
          </p>
        </div>
      </div>
    </div>
  );
}
