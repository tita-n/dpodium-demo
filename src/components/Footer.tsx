import Link from "next/link";

const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "+2348064976977";
const ADDRESS = "31b Aromire Ave, Ikeja, 101233, Lagos, Nigeria";

export default function Footer() {
  return (
    <footer
      className="bg-charcoal-900 border-t border-charcoal-700/50"
      id="contact-section"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 32 32"
                className="h-7 w-7 text-gold"
                aria-hidden="true"
                fill="none"
              >
                <path
                  d="M8 26V14L16 8L24 14V26"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 26V17L16 13L20 17V26"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeOpacity="0.7"
                />
              </svg>
              <span className="font-heading text-base font-semibold text-white">
                D&apos;Podium
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-300">
              Event venue in Ikeja, Lagos.
              <br />
              Open 24 hours.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-gold">
              Get in touch
            </h3>
            <address className="not-italic text-sm leading-relaxed text-charcoal-300">
              {ADDRESS}
              <br />
              Lagos, Nigeria
            </address>
            <div className="space-y-3">
              <a
                href={`tel:${PHONE_CLEAN}`}
                className="inline-flex items-center gap-2 text-sm text-charcoal-200 hover:text-white transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.11 19.11 0 01-8.63 1.04 19.11 19.11 0 01-6.78-2.74 19.09 19.09 0 01-2.74-6.79A19.11 19.11 0 012.12 7.82 2 2 0 014.11 5.83v-3a2 2 0 012.18-2 19.11 19.11 0 018.63-1.04 19.11 19.11 0 016.78 2.74 19.09 19.09 0 012.74 6.79A19.11 19.11 0 0119.88 16.18 2 2 0 0122 16.92z" />
                </svg>
                <span>{PHONE}</span>
              </a>
              <a
                href={`https://wa.me/${PHONE_CLEAN}`}
                className="inline-flex items-center gap-2 text-sm text-charcoal-200 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                </svg>
                <span>WhatsApp: {PHONE}</span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-gold">
              This site
            </h3>
            <nav className="mt-4 space-y-3 text-sm">
              <ul className="space-y-2">
                {[
                  { label: "Home", href: "/" },
                  { label: "Halls & Spaces", href: "/halls" },
                  { label: "Why D'Podium", href: "/why" },
                  { label: "Gallery", href: "/gallery" },
                  { label: "Contact", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-charcoal-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-charcoal-700/50 pt-6 md:flex-row">
          <p className="text-xs text-charcoal-400">
            Demo site built by{" "}
            <Link
              href="https://vertexstudio.ng"
              className="text-gold hover:text-gold-light transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vertex Studio
            </Link>
          </p>
          <p className="text-xs text-charcoal-500">
            Information on this site is drawn from D&apos;Podium&apos;s public listings.
            <br className="hidden sm:block" />
            Add your own photos, prices and real testimonials before going live.
          </p>
        </div>
      </div>
    </footer>
  );
}
