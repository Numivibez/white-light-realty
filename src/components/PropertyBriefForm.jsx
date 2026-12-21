import { useState } from 'react';

const planOptions = [
  { id: 'basic', label: 'Basic (₦50,000)' },
  { id: 'deluxe', label: 'Deluxe (₦150,000)' },
  { id: 'premium', label: 'Premium (₦200,000)' },
];

export default function PropertyBriefForm({
  selectedService = 'consulting',
  selectedPlan = 'deluxe',
  onSelectPlan = () => {},
}) {
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [nonNegotiables, setNonNegotiables] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="max-w-2xl mx-auto mt-10">
      <form
        onSubmit={handleSubmit}
        className="relative rounded-lg border border-white/15 bg-zinc-900/75 p-5 sm:p-6 backdrop-blur-sm"
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-zinc-800 text-sm font-medium text-white shadow-[0_0_24px_rgba(255,255,255,0.5)]">
          2
        </div>

        <p className="mt-2 mb-5 text-center text-xs sm:text-sm tracking-wide text-zinc-300">
          Step 2. Property Preferences
        </p>

        <div className="mb-5">
          <label className="block text-xs sm:text-sm text-zinc-300 mb-2">
            Selected Plan
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {planOptions.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => onSelectPlan(plan.id)}
                className={`rounded-md border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                  selectedPlan === plan.id
                    ? 'border-white bg-white text-black'
                    : 'border-white/15 bg-zinc-950/80 text-zinc-300 hover:border-white/40'
                }`}
              >
                {plan.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-xs sm:text-sm text-zinc-300 mb-2">
            Preferred Location &amp; Budget
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Preferred Location"
              required
              className="w-full rounded-md border border-white/15 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-white/50 focus:outline-none transition"
            />
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Budget"
              required
              className="w-full rounded-md border border-white/15 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-white/50 focus:outline-none transition"
            />
          </div>
        </div>

        <div className="mb-5">
          <label
            htmlFor="non-negotiables"
            className="block text-xs sm:text-sm text-zinc-300 mb-2"
          >
            What are your exact non-negotiables?
          </label>
          <textarea
            id="non-negotiables"
            rows={3}
            value={nonNegotiables}
            onChange={(e) => setNonNegotiables(e.target.value)}
            placeholder="e.g. 4 bedrooms, natural light, gated security..."
            className="w-full resize-none rounded-md border border-white/15 bg-zinc-950/80 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-white/50 focus:outline-none transition"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-white py-3 text-xs sm:text-sm font-semibold tracking-[0.18em] text-black uppercase hover:bg-zinc-200 transition cursor-pointer"
        >
          Submit Brief
        </button>

        {submitted && (
          <p className="mt-4 text-center text-xs sm:text-sm text-zinc-300">
            Brief received for{' '}
            <span className="text-white uppercase">{selectedService}</span> (
            <span className="text-white capitalize">{selectedPlan}</span> plan)
            {location ? ` in ${location}` : ''}. We will be in touch shortly.
          </p>
        )}
      </form>
    </section>
  );
}
