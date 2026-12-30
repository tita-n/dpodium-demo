import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "2348064976977";
const RATING = 4.4;
const REVIEW_COUNT = 1481;

/* ---------- stars (brass, single use in hero) ---------- */
function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span
      className="inline-flex items-center -rotate-0"
      style={{ color: "#B08A4A" }}
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-4.5 w-4.5"
          aria-hidden="true"
          fill={
            i < full
              ? "#B08A4A"
              : i === full && half
              ? "url(#starHalf)"
              : "none"
          }
          stroke="#B08A4A"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <linearGradient id="starHalf">
              <stop offset="50%" stopColor="#B08A4A" />
              <stop offset="50%" stopColor="none" />
            </linearGradient>
          </defs>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

const SECTION_LG = "py-12 sm:py-16 lg:py-24";
const MAX = "max-w-[1120px]";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">

        {/* ============================================================
           HERO — one column of type on the left, programme card on the right.
           Mobile: stacked, card under the buttons as a single bordered strip.
           ============================================================ */}
        <section
          className={`relative overflow-hidden bg-ink border-b border-brass-soft ${SECTION_LG}`}
          aria-label="Introduction"
        >
          {/* top hairline */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-brass-line opacity-60" aria-hidden="true" />

          <div className={`mx-auto ${MAX} px-5 sm:px-6 lg:px-8`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">

              {/* LEFT — type column */}
              <div className={`lg:col-span-7 ${"hero-fade"}`}>
                {/* meta line — one small sentence-case line only */}
                <p className="mb-6 text-xs uppercase tracking-[0.18em] text-brass">
                  Event venue in Ikeja, Lagos
                </p>

                {/* name — one headline, no second logo in the panel */}
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.015] text-bone">
                  D&apos;<span className="text-brass">Podium</span>
                  <br />
                  <span className="text-bone-soft">
                    International Event Centre
                  </span>
                </h1>

                {/* tagline */}
                <p className="mt-6 text-xl sm:text-2xl leading-relaxed text-bone-soft max-w-[480px]">
                  Events in Ikeja, open around the clock.
                </p>

                {/* rating — inline with the star, plain line, no pill */}
                <p className="mt-6 flex items-center gap-3 text-base text-bone">
                  <StarRating rating={RATING} />
                  <span className="font-medium">{RATING}</span>
                  <span className="text-muted">
                    from {REVIEW_COUNT.toLocaleString()} reviews
                  </span>
                </p>

                {/* two buttons, plain labels, no arrows */}
                <div className="mt-9 flex flex-wrap gap-4 sm:gap-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-brass px-7 py-3.5 text-sm font-semibold text-ink shadow-sm shadow-brass/20 transition-colors hover:bg-bone hover:shadow-md focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
                  >
                    Plan your event
                  </Link>
                  <a
                    href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20D%27Podium%20International%20Event%20Centre.`}
                    className="inline-flex items-center justify-center rounded-full border-2 border-brass-line px-7 py-3.5 text-sm font-semibold text-brass transition-colors hover:bg-brass hover:border-brass hover:text-ink focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Call the venue
                  </a>
                </div>

                {/* quick facts line — one quiet row separated by thin rules, no pills */}
                <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
                  <span>4.4 from 1,481 reviews</span>
                  <span className="rule-ink w-6 self-stretch" aria-hidden="true" />
                  <span>Open 24 hours</span>
                  <span className="rule-ink w-6 self-stretch" aria-hidden="true" />
                  <span>31b Aromire Ave, Ikeja</span>
                  <span className="rule-ink w-6 self-stretch hidden sm:inline" aria-hidden="true" />
                  <span className="hidden sm:inline">Large events over 500 guests get tight</span>
                </div>
              </div>

              {/* RIGHT — programme card (tall narrow, no gradient, no second logo) */}
              <aside className="hidden lg:block lg:col-span-5" aria-label="Venue details">
                <div className="programme-card relative h-full min-h-[340px] rounded-sm p-7 sm:p-8 flex flex-col justify-between">
                  {/* top label */}
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">
                    Programme
                  </p>

                  {/* three separate lines with thin brass rules between */}
                  <div className="flex flex-col gap-0">
                    <div className="flex items-start justify-between gap-4">
                      <address className="not-italic text-sm text-bone leading-relaxed" style={{ fontStyle: "normal" }}>
                        31b Aromire Ave, Ikeja<br />
                        101233, Lagos, Nigeria
                      </address>
                    </div>
                    <div className="rule-brass my-5 w-full" aria-hidden="true" />
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm text-bone">
                        Open 24 hours
                      </p>
                    </div>
                    <div className="rule-brass my-5 w-full" aria-hidden="true" />
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm text-bone">
                        <span className="font-medium">{RATING}</span>
                        <span className="text-muted ml-1">/ 5</span>
                        <span className="text-muted ml-2">·</span>
                        <span className="text-muted">{REVIEW_COUNT.toLocaleString()} reviews</span>
                      </p>
                    </div>
                  </div>

                  {/* bottom: small mark */}
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-2 leading-relaxed">
                    D&apos;Podium International Event Centre
                  </p>
                </div>
              </aside>
            </div>

            {/* Mobile programme strip — single bordered strip under the buttons */}
            <div className="mt-10 lg:hidden" aria-label="Venue details">
              <div className="programme-card rounded-sm p-5 sm:p-6 flex flex-col gap-3">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Programme</p>
                <address className="not-italic text-sm text-bone leading-relaxed" style={{ fontStyle: "normal" }}>
                  31b Aromire Ave, Ikeja<br />
                  101233, Lagos, Nigeria
                </address>
                <div className="rule-brass w-full" aria-hidden="true" />
                <p className="text-sm text-bone">
                  Open 24 hours
                </p>
                <div className="rule-brass w-full" aria-hidden="true" />
                <p className="text-sm text-bone">
                  <span className="font-medium">{RATING}</span>
                  <span className="text-muted ml-1">/ 5</span>
                  <span className="text-muted ml-2">·</span>
                  <span className="text-muted">{REVIEW_COUNT.toLocaleString()} reviews</span>
                </p>
                <div className="rule-brass w-full" aria-hidden="true" />
                <p className="text-[10px] uppercase tracking-[0.25em] text-muted-2 leading-relaxed text-right">
                  D&apos;Podium International Event Centre
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
           THE SPACE — editorial two-column list, not cards.
           Hairline rule, serif name left, one sentence right; hover turns rule brass.
           ============================================================ */}
        <section
          className={`bg-ink border-b border-brass-soft ${SECTION_LG}`}
          aria-label="The space"
        >
          <div className={`mx-auto ${MAX} px-5 sm:px-6 lg:px-8`}>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight tracking-[-0.02] text-bone">
              What you get
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted max-w-[48em]">
              A large multi-purpose hall plus kitchenette, changing rooms, VIP lounges, a food court, a dessert studio and a basketball court. Here are a few of the spaces you can book.
            </p>

            {/* editorial list */}
            <dl className="mt-10 grid gap-0 divide-y divide-ink-line lg:grid-cols-2">
              {[
                {
                  name: "Main Event Hall",
                  body: "A large main hall that can be divided into smaller halls for one big event or several rooms at once.",
                },
                {
                  name: "Kitchenette",
                  body: "A spacious kitchenette on site, useful when you bring your own caterers or need prep space.",
                },
                {
                  name: "Changing rooms",
                  body: "Changing rooms on the premises for guests, bridal parties, vendors or performers.",
                },
                {
                  name: "VIP lounges",
                  body: "VIP lounges available for special guests, dignitaries or your closest guests.",
                },
                {
                  name: "Food court",
                  body: "A food court area on the premises for guests to eat and move around during an event.",
                },
                {
                  name: "Dessert studio",
                  body: "A dessert studio on the premises, suited to desserts, cakes and a dessert station for your guests.",
                },
                {
                  name: "Basketball court",
                  body: "A basketball court on the premises, which can add an activity area to a larger event or gathering.",
                },
              ].map((row, i) => (
                <div
                  key={row.name}
                  className={`group relative flex gap-6 py-6 first:pt-0 last:pb-0 ${i < 4 ? "lg:col-span-1" : "lg:col-span-2"}`}
                >
                  {/* hover turns the hairline brass */}
                  <hr
                    className="mb-0 mt-0 w-0.5 flex-shrink-0 self-stretch bg-muted-2 transition-colors group-hover:bg-brass"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1 pt-1">
                    <dt className="font-display text-xl font-semibold text-bone leading-tight">
                      {row.name}
                    </dt>
                    <dd className="text-base text-muted leading-relaxed max-w-prose">
                      {row.body}
                    </dd>
                  </div>
                  <div className="hidden lg:block" />
                </div>
              ))}
            </dl>

            {/* one link to the full list — no arrow */}
            <div className="mt-10">
              <Link
                href="/halls"
                className="inline-flex items-center justify-center text-sm font-medium text-brass transition-colors hover:text-bone hover:border-b border-brass-soft pb-0.5"
              >
                See all spaces
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
           WHY GUESTS CHOOSE IT — three points, one brass rule above, no icon grid.
           ============================================================ */}
        <section
          className={`bg-ink border-b border-brass-soft ${SECTION_LG}`}
          aria-label="Why guests choose it"
        >
          <div className={`mx-auto ${MAX} px-5 sm:px-6 lg:px-8`}>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight tracking-[-0.02] text-bone">
              Why guests choose it
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted max-w-[48em]">
              What makes this venue stand out, drawn from the listing and from what reviewers say.
            </p>

            {/* one brass rule above the three lines */}
            <div className="mt-10 rule-brass" aria-hidden="true" />

            <div className="mt-6 grid gap-8 sm:grid-cols-3">
              {[
                "On Aromire Avenue in Ikeja, with a clear address of 31b Aromire Ave, Ikeja, 101233.",
                "Open 24 hours, so late events and early call-times are possible.",
                "Reviewers mention spacious parking with a fire exit, strong air conditioning and lighting, sound proofing, an on-site kitchen, and restrooms with attendants.",
              ].map((line) => (
                <p key={line} className="text-base text-bone leading-relaxed max-w-prose">
                  {line}
                </p>
              ))}
            </div>

            {/* one link — no arrow */}
            <div className="mt-10">
              <Link
                href="/why"
                className="inline-flex items-center justify-center text-sm font-medium text-brass transition-colors hover:text-bone hover:border-b border-brass-soft pb-0.5"
              >
                Read the full reasons
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
           GALLERY STRIP — scrapbook grid: one wide tile, two small, dashed brass placeholders.
           Label under each tile in small sentence case, no chip inside.
           ============================================================ */}
        <section
          className={`bg-ink border-b border-brass-soft ${SECTION_LG}`}
          aria-label="Gallery preview"
        >
          <div className={`mx-auto ${MAX} px-5 sm:px-6 lg:px-8`}>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight tracking-[-0.02] text-bone">
              Your photos here
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted max-w-[48em]">
              This demo shows where your real photos will go. Each placeholder is labelled so you can drop in your own images before going live.
            </p>

            <div className="mt-10 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {/* wide tile */}
              <div className="col-span-1 sm:col-span-2 lg:col-span-2 aspect-[4/3] dash-brass rounded-sm flex items-center justify-center p-6">
                <p className="text-sm text-muted-2 leading-relaxed text-center select-none">
                  Photo: main hall (add your photo)
                </p>
              </div>

              {/* small tile */}
              <div className="aspect-square dash-brass rounded-sm flex items-center justify-center p-5">
                <p className="text-sm text-muted-2 leading-relaxed select-none">
                  Photo: VIP lounge (add your photo)
                </p>
              </div>

              {/* small tile */}
              <div className="aspect-square dash-brass rounded-sm flex items-center justify-center p-5">
                <p className="text-sm text-muted-2 leading-relaxed select-none">
                  Photo: kitchenette (add your photo)
                </p>
              </div>

              {/* small tile */}
              <div className="aspect-square dash-brass rounded-sm flex items-center justify-center p-5">
                <p className="text-sm text-muted-2 leading-relaxed select-none">
                  Photo: basketball court (add your photo)
                </p>
              </div>
            </div>

            {/* labels under each tile — small sentence case, no chip */}
            <div className="mt-4 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Main hall",
                "VIP lounge",
                "Kitchenette",
                "Basketball court",
              ].map((label) => (
                <p key={label} className="text-sm text-muted">
                  {label}
                </p>
              ))}
            </div>

            {/* one link — no arrow */}
            <div className="mt-10">
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center text-sm font-medium text-brass transition-colors hover:text-bone hover:border-b border-brass-soft pb-0.5"
              >
                Open full gallery
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
           CLOSING BAND — deep wine block, serif sentence, two bone buttons on wine.
           One bold accent, used in one place only.
           ============================================================ */}
        <section
          className="bg-wine relative overflow-hidden border-t border-wine"
          aria-label="Call to action"
        >
          <div className={`mx-auto ${MAX} px-5 sm:px-6 lg:px-8 py-[120px]`}>
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-[-0.02] text-bone">
                Plan your event at D&apos;Podium
              </h2>
              <p className="mt-5 text-lg text-bone-soft leading-relaxed max-w-xl">
                A large multi-purpose hall in Ikeja, open 24 hours. Send an enquiry through WhatsApp or call us.
              </p>

              <div className="mt-10 flex flex-wrap gap-4 sm:gap-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-bone px-7 py-3.5 text-sm font-semibold text-wine-2 transition-colors hover:bg-wine hover:text-bone focus-visible:outline-2 focus-visible:outline-bone focus-visible:outline-offset-2"
                >
                  Plan your event
                </Link>
                <a
                  href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20D%27Podium%20International%20Event%20Centre.`}
                  className="inline-flex items-center justify-center rounded-full border-2 border-bone px-7 py-3.5 text-sm font-semibold text-bone transition-colors hover:bg-bone hover:text-wine-2 focus-visible:outline-2 focus-visible:outline-bone focus-visible:outline-offset-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Call the venue
                </a>
              </div>

              <p className="mt-8 text-sm text-bone-soft text-center sm:text-left">
                {PHONE} · 31b Aromire Ave, Ikeja, Lagos
              </p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
