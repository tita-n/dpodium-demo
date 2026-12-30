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
      className="group relative overflow-hidden rounded-2xl border border-charcoal-700/40 bg-charcoal-700/60 aspect-video"
      aria-label={item.caption}
    >
      {/* Placeholder block */}
      <div className="absolute inset-0 flex items-center justify-center bg-charcoal-800/80 backdrop-blur-sm">
        <div className="text-center">
          {/* Camera icon */}
          <svg
            viewBox="0 0 24 24"
            className="mx-auto h-10 w-10 text-charcoal-500 group-hover:text-gold-light transition-colors"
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
          {/* Frame for overlay effect */}
          <div className="mt-6 mx-auto max-w-xs rounded-full border border-charcoal-600/50 bg-charcoal-900/80 px-5 py-2 backdrop-blur-sm">
            <p className="text-sm font-medium text-charcoal-300 group-hover:text-white transition-colors">
              {item.caption}
            </p>
          </div>
        </div>
      </div>

      {/* Gold corner accents */}
      <div className="absolute top-0 right-0 h-0.5 w-12 bg-gold/30" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 h-0.5 w-12 bg-gold/30" aria-hidden="true" />

      {/* Label */}
      <figcaption className="absolute bottom-3 left-3 z-10 rounded-full bg-charcoal-900/70 bg-opacity-80 backdrop-blur-sm px-3 py-1 text-xs font-medium text-gold-light">
        {item.label}
      </figcaption>
    </figure>
  );
}

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        {/* Header */}
        <section className="bg-charcoal-800 border-b border-charcoal-700/50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-charcoal-900/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light">
              Gallery
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Gallery
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal-300">
              This demo shows where your real photos will go. Each placeholder is labelled so you can
              drop in your own images before going live.
            </p>
            <div className="mt-6 rounded-xl border border-gold/25 bg-gold-muted p-5 text-sm text-charcoal-800">
              <p className="font-semibold">Before launch, add real photos of:</p>
              <ul className="mt-2 space-y-1 text-charcoal-700">
                {[
                  "The main hall and divided halls",
                  "VIP lounges and changing rooms",
                  "Kitchenette, food court and dessert studio",
                  "Basketball court, restrooms and parking",
                  "The entrance on Aromire Avenue",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="mt-1.5 shrink-0 text-gold">•</span>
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
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
