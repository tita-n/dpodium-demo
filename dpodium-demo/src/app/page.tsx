import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "+2348064976977";
const RATING = 4.4;
const REVIEW_COUNT = 1481;

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className="fieldset-legend inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-4 w-4"
          aria-hidden="true"
          fill={i < full ? "currentColor" : i === full && half ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span >
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        {/* ===== HERO ===== */}
        <section
          className="relative overflow-hidden bg-charcoal-900 pt-16 sm:pt-20"
          aria-label="Introduction"
        >
          {/* Subtle gold shimmer accent stripe */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gold" aria-hidden="true" />
          <div className="absolute inset-x-0 top-1 h-[2px] bg-gold-light/30 gold-shimmer" aria-hidden="true" />

          {/* Decorative gold corner marks */}
          <div className="absolute -top-24 -right-24 h-48 w-48 border-r-2 border-b-2 border-gold/20 rounded-r-none pointer-events-none sm:block" aria-hidden="true" />
          <div className="absolute -bottom-24 -left-24 h-48 w-48 border-l-2 border-t-2 border-gold/20 rounded-t-none pointer-events-none sm:block" aria-hidden="true" />

          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
            <div className="max-w-3xl">
              {/* Eyebrow */}
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-charcoal-800/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-gold-light animate-pulse" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                </span>
                Open 24 hours · Ikeja, Lagos
              </p>

              {/* Name */}
              <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                D&apos;<span className="text-gold">Podium</span>
                <br />
                <span className="font-light text-white/90">International Event Centre</span>
              </h1>

              {/* Tagline */}
              <p className="mt-5 text-xl leading-relaxed text-charcoal-200 sm:text-2xl lg:text-3xl">
                Event venue in Ikeja, Lagos.
              </p>

              {/* Rating block */}
              <div className="mt-6 flex items-center gap-3 rounded-full border border-charcoal-700/60 bg-charcoal-800/40 px-5 py-3 backdrop-blur-sm">
                <StarRating rating={RATING} />
                <span className="text-lg font-semibold text-white">{RATING}</span>
                <span className="text-charcoal-300">·</span>
                <span className="text-charcoal-300">
                  from{" "}
                  <span className="font-semibold text-white">{REVIEW_COUNT.toLocaleString()}</span>{" "}
                  Google reviews
                </span>
              </div>

              {/* CTA buttons */}
              <div className="mt-8 flex flex-wrap gap-4 sm:gap-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal-900 shadow-lg shadow-gold/20 transition-all hover:bg-gold-light hover:shadow-xl hover:shadow-gold/30 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                >
                  Plan your event
                  <svg viewBox="0 0 24 24" className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20D%27Podium%20International%20Event%20Centre.`}
                  className="inline-flex items-center justify-center rounded-full border-2 border-gold/60 px-7 py-3.5 text-sm font-semibold text-gold hover:bg-gold-muted hover:border-gold transition-all focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                  </svg>
                  Call or WhatsApp
                </a>
              </div>

              {/* Quick facts row */}
              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {[
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                      </svg>
                    ),
                    label: "Open 24 hours",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                      </svg>
                    ),
                    label: "31b Aromire Ave, Ikeja",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                      </svg>
                    ),
                    label: "Over 500 guests",
                  },
                ].map((fact) => (
                  <div key={fact.label} className="flex items-start gap-3">
                    {fact.icon}
                    <span className="text-sm text-charcoal-300">{fact.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== INTRO STRIP ===== */}
        <section className="bg-charcoal-800 border-y border-charcoal-700/50 py-10">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <blockquote className="max-w-2xl text-center text-lg leading-relaxed text-charcoal-200 sm:text-xl font-light">
              &ldquo;A large multi-purpose hall that can be divided into smaller halls.&rdquo;
            </blockquote>
            <p className="mt-4 text-xs text-charcoal-500">
              — From reviews on D&apos;Podium International Event Centre
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
