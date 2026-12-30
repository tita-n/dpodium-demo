import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-charcoal-900">
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <div className="max-w-md">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-charcoal-800/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light">
            Page not found
          </p>
          <h1 className="font-heading text-5xl font-bold tracking-tight text-white">
            404
          </h1>
          <p className="mt-4 text-xl leading-relaxed text-charcoal-200">
            This page isn&apos;t part of D&Podium International Event Centre.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-charcoal-900 shadow-lg shadow-gold/20 transition-all hover:bg-gold-light"
            >
              Go home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-gold/60 px-6 py-3 text-sm font-semibold text-gold hover:bg-gold-muted transition-colors"
            >
              Contact the venue
            </Link>
          </div>
        </div>
      </main>
      <footer className="border-t border-charcoal-700/50 py-6 text-center text-xs text-charcoal-500">
        Demo site built by Vertex Studio
      </footer>
    </div>
  );
}
