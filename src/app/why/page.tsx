import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DNAME = "D&Podium";

const points = [
  {
    title: "Easy to find on Aromire Ave",
    body:
      `${DNAME} sits on Aromire Avenue in Ikeja, with a clear address of 31b Aromire Ave, Ikeja, 101233.`,
  },
  {
    title: "Open 24 hours",
    body:
      "The venue is open 24 hours, so late events and early call-times are possible.",
  },
  {
    title: "Spacious parking with a fire exit",
    body:
      "Reviewers mention spacious parking with a fire exit, useful for events with many guests and vehicles.",
  },
  {
    title: "Strong air conditioning and lighting",
    body:
      "Reviewers describe strong air conditioning and lighting across the venue.",
  },
  {
    title: "Sound proofing",
    body:
      "Reviewers mention sound proofing, which helps keep events contained and comfortable.",
  },
  {
    title: "On-site kitchen",
    body:
      "A spacious kitchenette is on site, helpful when you bring your own caterers or need prep space.",
  },
  {
    title: "Restrooms with attendants",
    body:
      "Reviewers describe clean restrooms with attendants on the premises.",
  },
  {
    title: "Extra facilities on site",
    body:
      "Reviewers also mention changing rooms, VIP lounges, a food court, a dessert studio and a basketball court.",
  },
];

function WhyPoint({ point }: { point: typeof points[0] }) {
  return (
    <div className="relative flex gap-5 rounded-2xl border border-charcoal-700/40 bg-charcoal-800/40 p-6 backdrop-blur-sm hover:border-gold/25 hover:bg-charcoal-800/60 transition-all">
      <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-charcoal-700 text-base font-semibold text-gold">
        {point.title.charAt(0)}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-lg font-semibold text-white">{point.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal-300">{point.body}</p>
      </div>
    </div>
  );
}

export default function WhyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        <section className="bg-charcoal-800 border-b border-charcoal-700/50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-charcoal-900/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light">
              Why guests choose {DNAME}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Why {DNAME}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal-300">
              What makes this venue stand out, drawn from the listing and from what reviewers say.
            </p>
          </div>
        </section>

        <section aria-label="Reasons to choose the venue">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {points.map((point) => (
                <WhyPoint key={point.title} point={point} />
              ))}
            </div>

            <div className="mt-12 rounded-xl border border-charcoal-700/40 bg-charcoal-800/40 p-6 backdrop-blur-sm">
              <h2 className="font-heading text-xl font-semibold text-white">Good for</h2>
              <ul className="mt-4 space-y-2 text-sm text-charcoal-300">
                {["Wedding receptions", "Parties", "Corporate events"].map((t) => (
                  <li
                    key={t}
                    className="inline-flex items-center gap-2 rounded-full border border-charcoal-700/40 bg-charcoal-700/30 px-4 py-2"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
