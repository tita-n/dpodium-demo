import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface SpaceCard {
  name: string;
  tagline: string;
  description: string;
  source: string;
  notes?: string;
}

const spaces: SpaceCard[] = [
  {
    name: "Main Event Hall",
    tagline: "Large multi-purpose hall · Divisible",
    description:
      "A large main hall that can be divided into smaller halls, so one booking can run as one big event or several rooms at the same time. Reviewers describe it as spacious and suitable for wedding receptions, parties and corporate events.",
    source: "Reviewers describe a large multi-purpose hall that can be divided into smaller halls.",
    notes: "Over 500 guests can get tight — plan your layout early.",
  },
  {
    name: "Kitchenette",
    tagline: "On-site kitchen · Catering support",
    description:
      "A spacious kitchenette on site, useful when you bring your own caterers or need prep space during an event.",
    source: "Reviewers mention a spacious kitchenette on site.",
  },
  {
    name: "Changing Rooms",
    tagline: "For guests & vendors",
    description:
      "Changing rooms available on the premises for guests, bridal parties, vendors or performers.",
    source: "Reviewers mention changing rooms on the premises.",
  },
  {
    name: "VIP Lounges",
    tagline: "For guests of honour",
    description:
      "VIP lounges available for special guests, dignitaries or your closest guests.",
    source: "Reviewers mention VIP lounges on site.",
  },
  {
    name: "Food Court",
    tagline: "For guests",
    description:
      "A food court area on the premises for guests to eat and move around during an event.",
    source: "Reviewers mention a food court on the premises.",
  },
  {
    name: "Dessert Studio",
    tagline: "Desserts & cakes",
    description:
      "A dessert studio on the premises, suited to desserts, cakes and a dessert station for your guests.",
    source: "Reviewers mention a dessert studio on site.",
  },
  {
    name: "Basketball Court",
    tagline: "Activity area on site",
    description:
      "A basketball court on the premises, which can add an activity area to a larger event or outdoor gathering.",
    source: "Reviewers mention a basketball court on the premises.",
  },
];

function HallCard({ space }: { space: SpaceCard }) {
  return (
    <article
      className="group relative flex flex-col rounded-xl border border-gold-line bg-card px-6 py-6 card-inset transition-all hover:border-gold hover:bg-card-hover hover:shadow-lg hover:shadow-gold/5"
    >
      {/* top gold hairline */}
      <div className="absolute top-0 right-6 left-6 h-[1px] bg-gold/30 group-hover:bg-gold/60 transition-colors" aria-hidden="true" />

      {/* name + tagline */}
      <div className="mb-4">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-dim">{space.tagline}</p>
        <h2 className="mt-2 font-heading text-xl font-semibold text-bone">{space.name}</h2>
      </div>

      {/* body */}
      <p className="text-sm leading-relaxed text-muted flex-1">{space.description}</p>

      {/* What reviewers say */}
      <details className="mt-5 border-t border-gold-soft pt-4">
        <summary className="cursor-pointer select-none">
          <span className="text-xs font-medium uppercase tracking-widest text-muted-dim">What reviewers say</span>
          <svg
            className="ml-2 inline h-3.5 w-3.5 shrink-0 text-muted-dim transition-transform group-open:rotate-180"
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </summary>
        <blockquote className="mt-2 italic text-sm leading-relaxed text-bone/80">
          &ldquo;{space.source}&rdquo;
        </blockquote>
        {space.notes && (
          <p className="mt-2 text-xs text-gold">{space.notes}</p>
        )}
      </details>
    </article>
  );
}

export default function HallsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        {/* Header */}
        <section className="bg-obsidian border-b border-gold-soft py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-bright">
              Spaces &amp; Facilities
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-bone">
              Halls and Spaces
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              A large multi-purpose hall that can be divided into smaller halls, plus a kitchenette,
              changing rooms, VIP lounges, a food court, a dessert studio and a basketball court.
            </p>
          </div>
        </section>

        {/* Cards grid */}
        <section aria-label="Hall and space listings" className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {spaces.map((space) => (
                <HallCard key={space.name} space={space} />
              ))}
            </div>

            {/* Note about capacity — dark panel, reviewer fact only */}
            <div className="mt-10 rounded-xl border border-gold-line bg-card px-6 py-5 card-inset">
              <p className="text-xs font-medium uppercase tracking-widest text-gold">A note on size</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Reviewers say over 500 guests can get tight. This site does not add a capacity figure —
                speak to the venue directly to plan your guest count and layout.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
