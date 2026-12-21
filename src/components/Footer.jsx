import logoFull from '../assets/WhiteLight Logo.png';

const serviceLinks = [
  { label: 'Consulting', href: '#brief' },
  { label: 'Rent', href: '#brief' },
  { label: 'Buy', href: '#brief' },
  { label: 'Sourcing', href: '#brief' },
  { label: 'Contact', href: '#brief' },
];

export default function Footer() {
  return (
    <div className="bg-black text-white pt-16 pb-8 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 items-center gap-10">
        {/* Left: Services */}
        <div className="justify-self-start">
          <h3 className="text-sm font-semibold text-white mb-3">
            Our Services
          </h3>
          <ul className="space-y-1.5 text-sm text-zinc-400">
            {serviceLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="hover:text-white transition"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Center: Logo */}
        <div className="flex justify-center">
          <img
            src={logoFull}
            alt="White Light Realty"
            className="h-24 w-auto object-contain"
          />
        </div>

        {/* Right: Social Links */}
        <div className="sm:justify-self-end">
          <h3 className="text-sm font-semibold text-white mb-3">
            Social Links
          </h3>
          <ul className="space-y-2.5 text-sm text-zinc-400">
            <li>
              <a
                href="#facebook"
                className="flex items-center gap-2.5 hover:text-white transition"
              >
                <svg
                  className="h-4 w-4 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
                </svg>
                <span>White Light</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/whitelightrealty?jplx=dGh3N2hqaTBuajF6&utm_source=qr"
                target="_blank"
                className="flex items-center gap-2.5 hover:text-white transition"
              >
                <svg
                  className="h-4 w-4 stroke-current fill-none shrink-0"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
                <span>@whitelightrealty</span>
              </a>
            </li>
            <li>
              <a
                href="https://x.com/WhiteLightreal?s=20"
                target="_blank"
                className="flex items-center gap-2.5 hover:text-white transition"
              >
                <svg
                  className="h-4 w-4 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3.04 4.8a4.28 4.28 0 0 0 1.32 5.71 4.25 4.25 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.44 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.1a12.12 12.12 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6Z" />
                </svg>
                <span>@whitelightrealty</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom divider & copyright */}
      <div className="max-w-5xl mx-auto border-t border-white/10 mt-12 pt-6 text-center text-xs text-zinc-500">
        &copy; {new Date().getFullYear()} White Light Realty. All rights reserved.
      </div>
    </div>
  );
}
