import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const gallery = [
  { label: "Main hall", caption: "Photo: main hall (add your photo)" },
  { label: "Divided hall view", caption: "Photo: divided hall (add your photo)" },
  { label: "VIP lounge", caption: "Photo: VIP lounge (add your photo)" },
  { label: "Kitchenette", caption: "Photo: kitchenette (add your photo)" },
  { label: "Changing rooms", caption: "Photo: changing rooms (add your photo)" },
  { label: "Food court", caption: "Photo: food court (add your photo)" },
  { label: "Dessert studio", caption: "Photo: dessert studio (add your photo)" },
  { label: "Basketball court", caption: "Photo: basketball court (add your photo)" },
  { label: "Restrooms", caption: "Photo: restrooms (add your photo)" },
  { label: "Parking", caption: "Photo: parking and fire exit (add your photo)" },
  { label: "Exterior / entrance", caption: "Photo: entrance on Aromire Ave (add your photo)" },
  { label: "Event in progress", caption: "Photo: event in the hall (add your photo)" },
];

function GalleryCard({ item }: { item: typeof gallery[0] }) {
  return (
    <figure
      className="group relative flex flex-col rounded-xl border border-gold-line bg-card overflow-hidden card-inset transition-all hover:border-gold hover:bg-card-hover hover:shadow-lg hover:shadow-gold/5"
      aria-label={item.caption}
    >
      {/* placeholder visual area */}
      <div className="aspect-video flex items-center justify-center bg-card">
        {/* subtle camera icon */}
        <div className="flex flex-col items-center gap-3 text-center">
          <svg
            viewBox="0 0 24 24"
            className="h-10 w-10 text-muted-dim group-hover:text-gold transition-colors"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          <p className="text-xs text-muted-dim group-hover:text-muted transition-colors max-w-[220px] leading-relaxed">
            {item.caption}
          </p>
        </div>
      </div>

      {/* gold hairline divider */}
      <div className="mx-4 my-0 h-[1px] bg-gold/20 group-hover:bg-gold/50 transition-colors" aria-hidden="true" />

      {/* label chip — below placeholder, no overlap with text */}
      <figcaption className="flex items-center justify-between gap-3 px-4 py-3 bg-card">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">{item.label}</span>
        <span className="shrink-0 text-xs text-muted-dim group-hover:text-gold transition-colors">
          Add your photo
        </span>
      </figcaption>

      {/* gold corner accent */}
      <div className="absolute top-0 right-0 h-0.5 w-12 bg-gold/20" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 h-0.5 w-12 bg-gold/20" aria-hidden="true" />
    </figure>
  );
}

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        {/* Header */}
        <section className="bg-obsidian border-b border-gold-soft py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-bright">
              Gallery
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-bone">
              Gallery
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              This demo shows where your real photos will go. Each placeholder is labelled so you can
              drop in your own images before going live.
            </p>
            <div className="mt-6 rounded-xl border border-gold-line bg-card px-6 py-5 card-inset">
              <p className="text-xs font-medium uppercase tracking-widest text-gold">Before launch, add real photos of:</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {[
                  "The main hall and divided halls",
                  "VIP lounges and changing rooms",
                  "Kitchenette, food court and dessert studio",
                  "Basketball court, restrooms and parking",
                  "The entrance on Aromire Avenue",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section aria-label="Photo gallery" className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {gallery.map((item) => (
                <GalleryCard key={item.label} item={item} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
