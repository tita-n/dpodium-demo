import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface SpaceCard {
  name: string;
  tagline: string;
  description: string;
  source: string; // what reviewers say
  notes?: string;
}

const spaces: SpaceCard[] = [
  {
    name: "Main Event Hall",
    tagline: "Large multi-purpose hall, divisible",
    description:
      "A large main hall that can be divided into smaller halls, so one booking can run as one big event or several rooms at the same time. Reviewers describe it as spacious and suitable for wedding receptions, parties and corporate events.",
    source: "Reviewers describe a large multi-purpose hall that can be divided into smaller halls.",
    notes: "Over 500 guests can get tight — plan your layout early.",
  },
  {
    name: "Kitchenette",
    tagline: "On-site kitchen for catering support",
    description:
      "A spacious kitchenette on site, useful when you bring your own caterers or need prep space during an event.",
    source: "Reviewers mention a spacious kitchenette on site.",
  },
  {
    name: "Changing Rooms",
    tagline: "Changing rooms for guests and vendors",
    description:
      "Changing rooms available on the premises for guests, bridal parties, vendors or performers.",
    source: "Reviewers mention changing rooms on the premises.",
  },
  {
    name: "VIP Lounges",
    tagline: "VIP lounges for guests of honour",
    description:
      "VIP lounges available for special guests, dignitaries or your closest guests.",
    source: "Reviewers mention VIP lounges on site.",
  },
  {
    name: "Food Court",
    tagline: "Food court for guests",
    description:
      "A food court area on the premises for guests to eat and move around during an event.",
    source: "Reviewers mention a food court on the premises.",
  },
  {
    name: "Dessert Studio",
    tagline: "Dessert studio",
    description:
      "A dessert studio on the premises, suited to desserts, cakes and a dessert station for your guests.",
    source: "Reviewers mention a dessert studio on site.",
  },
  {
    name: "Basketball Court",
    tagline: "Basketball court on site",
    description:
      "A basketball court on the premises, which can add an activity area to a larger event or outdoor gathering.",
    source: "Reviewers mention a basketball court on the premises.",
  },
];

function HallCard({ space }: { space: SpaceCard }) {
  return (
    <article
      className="group relative rounded-2xl border border-charcoal-700/40 bg-charcoal-800/40 p-6 text-charcoal-100 backdrop-blur-sm shadow-sm hover:border-gold/30 hover:bg-charcoal-800/60 hover:shadow-md hover:shadow-gold/5 transition-all"
    >
      {/* Gold top accent */}
      <div className="absolute top-0 right-6 h-1 w-20 rounded-full bg-gold/20" aria-hidden="true" />
      <div className="absolute top-1 right-6 h-1 w-20 rounded-full bg-gold shimmer" aria-hidden="true" />

      {/* Name + tagline */}
      <div className="mb-4">
        <h2 className="font-heading text-xl font-semibold text-white">{space.name}</h2>
        <p className="mt-1 text-sm font-medium text-gold">{space.tagline}</p>
      </div>

      {/* Body */}
      <p className="text-sm leading-relaxed text-charcoal-300">{space.description}</p>

      {/* What reviewers say */}
      <details className="mt-4 border-t border-charcoal-700/40 pt-4">
        <summary className="cursor-pointer text-xs font-medium uppercase tracking-wider text-charcoal-400 hover:text-gold-light transition-colors select-none">
          What reviewers say
          <svg
            className="ml-2 inline h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180"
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
        <blockquote className="mt-2 italic text-sm leading-relaxed text-charcoal-200">
          &ldquo;{space.source}&rdquo;
        </blockquote>
        {space.notes && (
          <p className="mt-2 text-xs text-gold-light">{space.notes}</p>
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
        <section className="bg-charcoal-800 border-b border-charcoal-700/50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-charcoal-900/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light">
              Spaces &amp; Facilities
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Halls and Spaces
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal-300">
              A large multi-purpose hall that can be divided into smaller halls, plus a kitchenette,
              changing rooms, VIP lounges, a food court, a dessert studio and a basketball court.
            </p>
          </div>
        </section>

        {/* Cards grid */}
        <section className="flex-1" aria-label="Hall and space listings">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {spaces.map((space) => (
                <HallCard key={space.name} space={space} />
              ))}
            </div>

            {/* Note about capacity — reviewer fact only */}
            <div className="mt-12 rounded-xl border border-gold/25 bg-gold-muted p-5 text-sm text-charcoal-800">
              <p className="font-semibold">A note on size</p>
              <p className="mt-1 leading-relaxed">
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
