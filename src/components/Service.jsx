import consultingImg from '../assets/consulting.webp';
import rentImg from '../assets/rent.webp';
import buyImg from '../assets/buy.webp';

const services = [
  { id: 'consulting', label: 'Consulting', image: consultingImg },
  { id: 'renting', label: 'Renting', image: rentImg },
  { id: 'buying', label: 'Buying', image: buyImg },
];

export default function Services({
  selectedService = 'consulting',
  onSelectService = () => {},
}) {
  return (
    <section className="max-w-2xl mx-auto">
      <h2 className="text-center text-2xl sm:text-3xl font-light tracking-[0.25em] text-zinc-200 uppercase mb-12">
        The Property Brief
      </h2>

      <div className="relative rounded-lg border border-white/15 bg-zinc-900/75 p-5 sm:p-6 backdrop-blur-sm">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-zinc-800 text-sm font-medium text-white shadow-[0_0_24px_rgba(255,255,255,0.5)]">
          1
        </div>

        <p className="mt-2 mb-5 text-center text-xs sm:text-sm tracking-wide text-zinc-300">
          Step 1. Select Service
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {services.map((service) => {
            const isSelected = selectedService === service.id;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                className={`relative h-28 sm:h-32 overflow-hidden rounded-md border transition cursor-pointer ${
                  isSelected
                    ? 'border-white ring-1 ring-white/50 shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                    : 'border-white/20 opacity-75 hover:opacity-100 hover:border-white/50'
                }`}
              >
                <img
                  src={service.image}
                  alt={service.label}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
                <span className="relative z-10 flex h-full w-full items-center justify-center text-xs sm:text-sm font-medium tracking-[0.15em] text-white uppercase">
                  {service.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
