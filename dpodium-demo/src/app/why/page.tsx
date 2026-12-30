import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const DNAME = "D&apos;Podium";

const points = [
  `Easy to find on Aromire Avenue in Ikeja, with a clear address of 31b Aromire Ave, Ikeja, 101233.`,
  `Open 24 hours, so late events and early call-times are possible.`,
  `Reviewers mention spacious parking with a fire exit, strong air conditioning and lighting, sound proofing, an on-site kitchen, and restrooms with attendants.`,
];

export default function WhyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        <section className="bg-ink border-b border-brass-soft pt-20 sm:pt-24 pb-12 sm:pb-16 lg:pb-24">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-[-0.02] text-bone">
              Why {DNAME}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted max-w-[48em]">
              What makes this venue stand out, drawn from the listing and from what reviewers say.
            </p>
          </div>
        </section>

        <section aria-label="Reasons to choose the venue" className="flex-1">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            {/* one brass rule above the three lines */}
            <div className="rule-brass" aria-hidden="true" />

            <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {points.map((line) => (
                <p key={line} className="text-base text-bone leading-relaxed max-w-prose">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
