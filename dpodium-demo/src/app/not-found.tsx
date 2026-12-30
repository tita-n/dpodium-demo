import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <div className="mx-auto max-w-md">
          <p className="text-xs uppercase tracking-[0.2em] text-brass">
            Page not found
          </p>
          <h1 className="mt-6 font-display text-6xl tracking-tight text-bone">
            404
          </h1>
          <p className="mt-5 text-lg text-muted max-w-sm leading-relaxed">
            This page isn&apos;t part of D&apos;Podium International Event Centre.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-sm bg-brass px-6 py-3 text-sm font-semibold text-ink shadow-sm shadow-brass/20 transition-colors hover:bg-bone hover:shadow-md"
            >
              Go home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm border-2 border-brass-line px-6 py-3 text-sm font-semibold text-brass transition-colors hover:bg-brass hover:text-ink"
            >
              Contact the venue
            </Link>
          </div>
        </div>
      </main>
      <footer className="border-t border-brass-soft py-6 text-center text-xs text-muted-2">
        Demo site built by Vertex Studio
      </footer>
    </div>
  );
}
