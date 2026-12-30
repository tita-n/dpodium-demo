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

/* scrapbook layout: wide, small, small, wide, small, small, ... */
function tileSpan(index: number): string {
  const cycle = index % 6;
  if (cycle === 0) return "col-span-1 sm:col-span-3 lg:col-span-3 aspect-[2/1]";
  if (cycle === 1 || cycle === 2) return "col-span-1 sm:col-span-2 lg:col-span-2 aspect-square";
  if (cycle === 3) return "col-span-1 sm:col-span-3 lg:col-span-3 aspect-[2/1]";
  return "col-span-1 sm:col-span-2 lg:col-span-2 aspect-square";
}

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        <section className="bg-ink border-b border-brass-soft py-12 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-[-0.02] text-bone">
              Gallery
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted max-w-[48em]">
              This demo shows where your real photos will go. Each placeholder is labelled so you can
              drop in your own images before going live.
            </p>

            <div className="mt-8 bg-ink-2 border border-brass-line rounded-sm p-6">
              <p className="text-sm text-brass">Before launch, add real photos of:</p>
              <ul className="mt-3 space-y-2 text-base text-muted list-disc list-inside">
                <li>The main hall and divided halls</li>
                <li>VIP lounges and changing rooms</li>
                <li>Kitchenette, food court and dessert studio</li>
                <li>Basketball court, restrooms and parking</li>
                <li>The entrance on Aromire Avenue</li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-label="Photo gallery" className="flex-1">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-6">
              {gallery.map((item, i) => (
                <div
                  key={item.label}
                  className={`${tileSpan(i)} dash-brass rounded-sm flex items-center justify-center p-5 sm:p-6 transition-colors hover:bg-ink-2`}
                  aria-label={item.caption}
                >
                  <p className="text-sm text-muted-2 leading-relaxed select-none text-center sm:text-left">
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>

            {/* labels under each tile */}
            <div className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
              {gallery.map((item) => (
                <p key={item.label} className="text-sm text-muted">
                  {item.label}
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
