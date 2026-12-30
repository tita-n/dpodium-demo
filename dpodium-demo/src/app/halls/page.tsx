import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DNAME = "D&apos;Podium";

const spaces = [
  {
    name: "Main Event Hall",
    body: "A large main hall that can be divided into smaller halls, so one booking can run as one big event or several rooms at the same time. Reviewers describe it as spacious and suitable for wedding receptions, parties and corporate events.",
  },
  {
    name: "Kitchenette",
    body: "A spacious kitchenette on site, useful when you bring your own caterers or need prep space during an event.",
  },
  {
    name: "Changing rooms",
    body: "Changing rooms available on the premises for guests, bridal parties, vendors or performers.",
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
    body: "A basketball court on the premises, which can add an activity area to a larger event or outdoor gathering.",
  },
];

export default function HallsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        {/* Header */}
        <section className="bg-ink border-b border-brass-soft py-12 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-[-0.02] text-bone">
              Halls and Spaces
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted max-w-[48em]">
              A large multi-purpose hall that can be divided into smaller halls, plus a kitchenette,
              changing rooms, VIP lounges, a food court, a dessert studio and a basketball court.
            </p>
          </div>
        </section>

        {/* Editorial list */}
        <section aria-label="Hall and space listings" className="flex-1">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8 pt-8 sm:pt-10 lg:pt-12 pb-12 sm:pb-16 lg:pb-20">
            <div className="grid gap-0 divide-y divide-ink-line lg:grid-cols-2">
              {spaces.map((space, i) => (
                <div
                  key={space.name}
                  className="group relative flex gap-6 py-8 first:pt-0 last:pb-0"
                >
                  {/* hover turns the hairline brass */}
                  <hr
                    className="mb-0 mt-0 w-0.5 flex-shrink-0 self-stretch bg-muted-2 transition-colors group-hover:bg-brass"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-2 pt-1">
                    <dt className="font-display text-2xl text-bone leading-tight">
                      {space.name}
                    </dt>
                    <dd className="text-base text-muted leading-relaxed max-w-prose">
                      {space.body}
                    </dd>
                  </div>
                  <div className="hidden lg:block" />
                </div>
              ))}
            </div>

            {/* note box — reviewer fact only, no invented capacity */}
            <div className="mt-12 bg-ink-2 border border-brass-line rounded-sm p-6">
              <p className="text-sm text-brass">A note on size</p>
              <p className="mt-2 text-base text-muted leading-relaxed">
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
