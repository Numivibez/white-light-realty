const plans = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'For those who want a quick, focused search.',
    price: '₦50,000',
    popular: false,
    features: [
      'Search for suitable properties (based on your preferences)',
      'Shortlist options for you',
      'Basic verification (location & property details)',
      'Quick updates via WhatsApp or call',
    ],
  },
  {
    id: 'deluxe',
    name: 'Deluxe',
    tagline: 'For a more comprehensive and hands-on experience.',
    price: '₦150,000',
    popular: true,
    features: [
      'Everything in the Basic Plan',
      'In-depth property evaluation (location, value, amenities)',
      'Site visits on your behalf',
      'Detailed report with options and recommendations',
      'Ongoing support until you make a decision',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'For clients who want a fully tailored, VIP experience.',
    price: '₦200,000',
    popular: false,
    features: [
      'Everything in the Deluxe Plan',
      'Access to premium & luxury properties',
      'Priority scheduling & faster turnaround',
      'Negotiation support',
      'Personalised advisory (from search to closure)',
    ],
  },
];

export default function Plans({ selectedPlan = 'deluxe', onSelectPlan = () => {} }) {
  const handleChoosePlan = (planId) => {
    onSelectPlan(planId);
    const briefSection = document.getElementById('brief');
    if (briefSection) {
      briefSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="plans" className="bg-black text-white py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.25em] text-zinc-400 uppercase mb-3">
            Our House Hunting Plans
          </p>
          <h2 className="text-3xl sm:text-4xl font-light tracking-wide text-white mb-3">
            Choose the plan that fits your needs.
          </h2>
          <p className="text-sm text-zinc-400">
            Three flexible options. One goal &mdash; to save you time and get
            you the right home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => {
            const isSelected = selectedPlan === plan.id;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-xl border p-6 sm:p-7 transition ${
                  plan.popular
                    ? 'border-white/50 bg-zinc-900 shadow-[0_0_35px_rgba(255,255,255,0.12)]'
                    : 'border-white/15 bg-zinc-950 hover:border-white/30'
                } ${isSelected ? 'ring-1 ring-white/40' : ''}`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1 text-[11px] font-semibold tracking-widest text-black uppercase">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-2xl font-medium text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                    {plan.tagline}
                  </p>

                  <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-6">
                    {plan.price}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                      >
                        <svg
                          className="h-4 w-4 shrink-0 mt-0.5 text-white"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChoosePlan(plan.id)}
                  className={`w-full rounded-full py-2.5 text-xs sm:text-sm font-semibold tracking-wider uppercase transition cursor-pointer ${
                    plan.popular
                      ? 'bg-white text-black hover:bg-zinc-200'
                      : 'border border-white/30 text-white hover:bg-white hover:text-black'
                  }`}
                >
                  Get Started
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
