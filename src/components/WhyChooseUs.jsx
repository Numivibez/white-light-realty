const reasons = [
  {
    title: 'Save Time',
    description: 'Let us do the search for you.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: 'Verified Listings',
    description: 'Only genuine, well-checked properties.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Expert Guidance',
    description: 'Get professional advice at every step.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 13a8 8 0 0 1 16 0" />
        <rect x="3" y="13" width="3" height="5" rx="1.5" />
        <rect x="18" y="13" width="3" height="5" rx="1.5" />
        <path strokeLinecap="round" d="M18 18v1a3 3 0 0 1-3 3h-3" />
      </svg>
    ),
  },
  {
    title: 'Tailored Options',
    description: 'Properties that match your needs & budget.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
        <circle cx="9" cy="7" r="2" fill="currentColor" />
        <circle cx="15" cy="12" r="2" fill="currentColor" />
        <circle cx="10" cy="17" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Seamless Experience',
    description: "From search to settlement, we've got you.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12l3 3 5-5M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0Z" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-black text-white py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.25em] text-zinc-400 uppercase mb-3">
            Why Choose White Light Realty?
          </p>
          <h2 className="text-3xl sm:text-4xl font-light tracking-wide text-white mb-3">
            Because your time is <span className="italic">valuable.</span>
          </h2>
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto">
            We handle the search, save you the stress, and bring you options
            that truly fit your lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/15 bg-zinc-950 p-5 text-center hover:border-white/35 transition"
            >
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-900 text-white">
                {item.icon}
              </div>
              <h3 className="text-sm font-medium text-white mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-white/15 bg-zinc-900/75 px-6 py-8 sm:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-2xl sm:text-3xl font-light text-white leading-snug">
              Find Your Light,
              <br />
              Own Your Light.
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-xs sm:text-sm text-zinc-300 mb-4">
              Let&apos;s find the perfect home for you &mdash; without the stress.
            </p>
            <a
              href="#brief"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wider text-black uppercase hover:bg-zinc-200 transition"
            >
              <span>Book Your House Hunt Today</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
