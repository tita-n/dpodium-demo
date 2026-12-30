import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "2348064976977";
const RATING = 4.4;
const REVIEW_COUNT = 1481;

/* ---------- stars ---------- */
function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span
      className="inline-flex items-center gap-0.5"
      style={{ color: "#C9A24B" }}
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-5 w-5"
          aria-hidden="true"
          fill={
            i < full
              ? "#C9A24B"
              : i === full && half
              ? "url(#starHalf)"
              : "none"
          }
          stroke="#C9A24B"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <linearGradient id="starHalf">
              <stop offset="50%" stopColor="#C9A24B" />
              <stop offset="50%" stopColor="none" />
            </linearGradient>
          </defs>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

/* ============================================================
   HOME PAGE
   ============================================================ */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">

        {/* ============================================================
           HERO  —  two-column on desktop, stacked on mobile
           Left: name, tagline, rating, CTAs, quick facts
           Right: designed panel (gold-gradient, monogram, address)
           ============================================================ */}
        <section className="relative overflow-hidden bg-obsidian border-b border-gold-soft py-16 sm:py-20 lg:py-24" aria-label="Introduction">
          {/* top gold hairline */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gold/40" aria-hidden="true" />
          <div className="absolute inset-x-0 top-[1px] h-[2px] bg-gold-shimmer" aria-hidden="true" />

          {/* corner accents */}
          <div className="absolute -top-20 -right-20 h-40 w-40 border-r-2 border-b-2 border-gold/15 rounded-r-none pointer-events-none sm:block" aria-hidden="true" />
          <div className="absolute -bottom-20 -left-20 h-40 w-40 border-l-2 border-t-2 border-gold/15 rounded-t-none pointer-events-none sm:block" aria-hidden="true" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

              {/* ---------- LEFT COLUMN ---------- */}
              <div className="max-w-xl">
                {/* eyebrow */}
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-bright">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-gold-bright animate-pulse" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
                  </span>
                  Open 24 hours · Ikeja, Lagos
                </p>

                {/* name */}
                <h1 className="font-heading text-4xl font-bold tracking-tight text-bone sm:text-5xl lg:text-6xl">
                  D&apos;<span className="text-gold">Podium</span>
                  <br />
                  <span className="font-light text-bone/80">International Event Centre</span>
                </h1>

                {/* tagline */}
                <p className="mt-5 text-xl leading-relaxed text-muted sm:text-2xl">
                  Event venue in Ikeja, Lagos.
                </p>

                {/* rating pill */}
                <div className="mt-6 flex items-center gap-3 rounded-xl border border-gold-soft bg-card px-5 py-3 card-inset">
                  <StarRating rating={RATING} />
                  <span className="text-lg font-semibold text-bone">{RATING}</span>
                  <span className="text-muted-dim">·</span>
                  <span className="text-muted">
                    from{" "}
                    <span className="font-semibold text-bone">{REVIEW_COUNT.toLocaleString()}</span>{" "}
                    Google reviews
                  </span>
                </div>

                {/* CTA buttons */}
                <div className="mt-8 flex flex-wrap gap-4 sm:gap-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-obsidian shadow-lg shadow-gold/20 transition-all hover:bg-gold-bright hover:shadow-xl hover:shadow-gold/30 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                  >
                    Plan your event
                    <svg viewBox="0 0 24 24" className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <a
                    href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20D%27Podium%20International%20Event%20Centre.`}
                    className="inline-flex items-center justify-center rounded-full border-2 border-gold/50 px-7 py-3.5 text-sm font-semibold text-gold transition-all hover:bg-gold-muted hover:border-gold hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24" className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                    </svg>
                    Call or WhatsApp
                  </a>
                </div>

                {/* quick facts */}
                <div className="mt-12 grid gap-5 sm:grid-cols-3">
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
                      <span className="text-sm text-muted">{fact.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ---------- RIGHT COLUMN: DESIGNED PANEL ---------- */}
              <div className="relative hidden lg:block">
                <div className="gold-gradient-panel rounded-2xl overflow-hidden">
                  {/* subtle grain / texture overlay */}
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage: `repeating-linear-gradient(45deg, rgba(201,164,75,0.25) 0px, rgba(201,164,75,0.25) 1px, transparent 1px, transparent 4px)`,
                    }}
                    aria-hidden="true"
                  />

                  {/* gold border frame */}
                  <div className="absolute inset-[3px] rounded-xl border border-gold/20 pointer-events-none" aria-hidden="true" />

                  {/* inner content */}
                  <div className="relative h-full flex flex-col justify-between gap-6 p-8 sm:p-10">
                    {/* top: small label */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-bright/70">
                        D&apos;Podium<br />International Event Centre
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-dim">
                        Event venue · Ikeja, Lagos
                      </p>
                    </div>

                    {/* center: large serif monogram */}
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <p className="font-heading text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-gold leading-none">
                        D&apos;Podium
                      </p>
                      <p className="mt-3 font-heading text-lg sm:text-xl font-light text-bone/70 tracking-wide">
                        International Event Centre
                      </p>
                      {/* decorative gold line */}
                      <div className="mt-5 h-[1px] w-20 bg-gold/40" aria-hidden="true" />
                      <p className="mt-4 text-sm text-muted">
                        Open 24 hours
                      </p>
                    </div>

                    {/* bottom: address + badge */}
                    <div className="flex flex-col items-center gap-3">
                      <div className="flex items-center gap-2 rounded-full border border-gold/20 bg-card px-4 py-1.5 text-xs text-gold-bright">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                        </svg>
                        Always open
                      </div>
                      <address className="not-italic text-center text-sm text-muted" style={{ fontStyle: "normal" }}>
                        31b Aromire Ave, Ikeja
                        <br />
                        101233, Lagos, Nigeria
                      </address>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile panel: shows below the hero content on small screens */}
            <div className="mt-12 lg:hidden">
              <div className="gold-gradient-panel rounded-2xl overflow-hidden">
                <div className="absolute inset-[3px] rounded-xl border border-gold/20 pointer-events-none" aria-hidden="true" />
                <div className="relative flex h-48 flex-col justify-between gap-4 p-6 sm:p-8">
                  <div className="text-center">
                    <p className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-gold leading-none">
                      D&apos;Podium
                    </p>
                    <p className="mt-2 text-sm text-muted">International Event Centre</p>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <div className="flex items-center gap-2 rounded-full border border-gold/20 bg-card px-4 py-1.5 text-xs text-gold-bright">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                      </svg>
                      Always open · Ikeja, Lagos
                    </div>
                    <address className="not-italic text-xs text-muted" style={{ fontStyle: "normal" }}>
                      31b Aromire Ave, Ikeja
                    </address>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
           STATS STRIP
           ============================================================ */}
        <section className="bg-obsidian border-y border-gold-soft py-16 sm:py-20 lg:py-24" aria-label="Key facts">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Rating",
                  value: "4.4",
                  sub: "from 1,481 reviews",
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ),
                },
                {
                  label: "Opening",
                  value: "Open 24 hours",
                  sub: "Late events, early call-times",
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                  ),
                },
                {
                  label: "Address",
                  value: "31b Aromire Ave",
                  sub: "Ikeja, 101233, Lagos",
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                },
                {
                  label: "Guest note",
                  value: "Over 500 guests",
                  sub: "Can get tight — plan early",
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 rounded-xl border border-gold-soft bg-card px-5 py-5 card-inset">
                  <span className="mt-0.5 shrink-0">{item.icon}</span>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-widest text-muted-dim">{item.label}</dt>
                    <dd className="mt-1 text-lg font-semibold text-bone">{item.value}</dd>
                    <dd className="mt-0.5 text-sm text-muted">{item.sub}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ============================================================
           THE SPACE — preview cards linking to /halls
           ============================================================ */}
        <section className="bg-obsidian border-b border-gold-soft py-16 sm:py-20 lg:py-24" aria-label="The space">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-bright">
              The space
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-bone">
              What you get
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              A large multi-purpose hall plus kitchenette, VIP lounges, a food court, a dessert studio
              and more. Here are a few of the spaces you can book.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  name: "Main Event Hall",
                  tagline: "Large · Divisible",
                  body: "A large main hall that can be divided into smaller halls for one big event or several rooms at once.",
                  href: "/halls",
                },
                {
                  name: "Kitchenette",
                  tagline: "On site",
                  body: "A spacious kitchenette on site, useful when you bring your own caterers or need prep space.",
                  href: "/halls",
                },
                {
                  name: "VIP Lounges",
                  tagline: "For special guests",
                  body: "VIP lounges available for special guests, dignitaries or your closest guests.",
                  href: "/halls",
                },
                {
                  name: "Basketball Court",
                  tagline: "Activity area",
                  body: "A basketball court on the premises, adding an activity area to a larger event or gathering.",
                  href: "/halls",
                },
              ].map((space) => (
                <Link
                  key={space.name}
                  href={space.href}
                  className="group block rounded-xl border border-gold-line bg-card px-6 py-6 card-inset transition-all hover:border-gold hover:bg-card-hover hover:shadow-lg hover:shadow-gold/5"
                >
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-dim">{space.tagline}</p>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-bone">{space.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{space.body}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold transition-colors group-hover:text-gold-bright">
                    See all spaces
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </p>
                </Link>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/halls"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-muted px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-obsidian focus-visible:outline-2 focus-visible:outline-gold"
              >
                View all halls and spaces
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
           WHY D'PODIUM — 4 short points with icons
           ============================================================ */}
        <section className="bg-obsidian border-b border-gold-soft py-16 sm:py-20 lg:py-24" aria-label="Why D'Podium">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-bright">
              Why D&apos;Podium
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-bone">
              Why guests choose it
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              What makes this venue stand out, drawn from the listing and from what reviewers say.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                  ),
                  title: "Open 24 hours",
                  body: "The venue is open 24 hours, so late events and early call-times are possible.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                      <path d="M12 13v4M12 8h.01" strokeWidth="2" />
                    </svg>
                  ),
                  title: "Parking with a fire exit",
                  body: "Reviewers mention spacious parking with a fire exit, useful for events with many guests.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3v18M3 12h18" strokeWidth="2" />
                      <circle cx="12" cy="12" r="3" fill="currentColor" />
                    </svg>
                  ),
                  title: "AC and sound proofing",
                  body: "Reviewers describe strong air conditioning and lighting, and sound proofing across the venue.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-6 w-6 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 13.87A8 8 0 005.67 3.5c0 1.3.7 2.5 1.93 3.22" /><path d="M2 22a8 8 0 0010.47-4.52" />
                      <path d="M18.33 16.5A8 8 0 0018.17 11.5c0 1.3-.7 2.5-1.93 3.22" />
                      <path d="M22 2h-4.5A9 9 0 0017 11.5" />
                    </svg>
                  ),
                  title: "On-site kitchen & food court",
                  body: "A spacious kitchenette and a food court on site, plus a dessert studio for your guests.",
                },
              ].map((point) => (
                <div key={point.title} className="flex gap-4 rounded-xl border border-gold-soft bg-card px-5 py-5 card-inset">
                  <span className="shrink-0">{point.icon}</span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-bone">{point.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{point.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/why"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-muted px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-obsidian focus-visible:outline-2 focus-visible:outline-gold"
              >
                Read more reasons
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
           GALLERY STRIP — 4 placeholders linking to /gallery
           ============================================================ */}
        <section className="bg-obsidian border-b border-gold-soft py-16 sm:py-20 lg:py-24" aria-label="Gallery preview">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-bright">
              Gallery
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-bone">
              Your photos here
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              This demo shows where your real photos will go. Each placeholder is labelled so you can
              drop in your own images before going live.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Main hall", caption: "Photo: main hall (add your photo)" },
                { label: "VIP lounge", caption: "Photo: VIP lounge (add your photo)" },
                { label: "Kitchenette", caption: "Photo: kitchenette (add your photo)" },
                { label: "Basketball court", caption: "Photo: basketball court (add your photo)" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href="/gallery"
                  className="group block rounded-xl border border-gold-line bg-card overflow-hidden card-inset transition-all hover:border-gold hover:bg-card-hover hover:shadow-lg hover:shadow-gold/5"
                >
                  {/* placeholder visual */}
                  <div className="aspect-video flex items-center justify-center bg-card">
                    <div className="flex flex-col items-center gap-3 text-center">
                      <svg viewBox="0 0 24 24" className="h-10 w-10 text-muted-dim group-hover:text-gold transition-colors" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                      <p className="text-xs text-muted-dim group-hover:text-muted transition-colors max-w-[200px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                  {/* label chip — below the placeholder, no overlap */}
                  <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-gold-soft">
                    <span className="text-xs font-medium uppercase tracking-widest text-gold">{item.label}</span>
                    <span className="shrink-0 text-xs text-muted-dim group-hover:text-gold transition-colors">
                      View gallery
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-muted px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-obsidian focus-visible:outline-2 focus-visible:outline-gold"
              >
                Open full gallery
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
           CLOSING BAND — strong CTA
           ============================================================ */}
        <section className="bg-obsidian border-t border-gold-soft relative overflow-hidden py-16 sm:py-20 lg:py-24" aria-label="Call to action">
          {/* decorative gold accents */}
          <div className="absolute -top-16 -right-16 h-32 w-32 border-r-2 border-b-2 border-gold/10 rounded-r-none pointer-events-none sm:block" aria-hidden="true" />
          <div className="absolute -bottom-16 -left-16 h-32 w-32 border-l-2 border-t-2 border-gold/10 rounded-t-none pointer-events-none sm:block" aria-hidden="true" />

          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-bright">
              Plan your event
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-bone">
              Plan your event at D&apos;Podium
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted mx-auto">
              A large multi-purpose hall in Ikeja, open 24 hours. Send an enquiry through WhatsApp or call us.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-obsidian shadow-lg shadow-gold/20 transition-all hover:bg-gold-bright hover:shadow-xl hover:shadow-gold/30 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
              >
                Plan your event
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20D%27Podium%20International%20Event%20Centre.`}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gold/50 px-7 py-3.5 text-sm font-semibold text-gold transition-all hover:bg-gold-muted hover:border-gold hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                </svg>
                Call or WhatsApp
              </a>
            </div>

            <p className="mt-8 text-sm text-muted">
              {PHONE} · 31b Aromire Ave, Ikeja, Lagos
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
