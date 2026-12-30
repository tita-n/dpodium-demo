import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian">
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <div className="mx-auto max-w-md">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-bright">
            Page not found
          </p>
          <h1 className="font-heading text-5xl font-bold tracking-tight text-bone">
            404
          </h1>
          <p className="mt-4 text-xl leading-relaxed text-muted">
            This page isn&apos;t part of D&apos;Podium International Event Centre.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-obsidian shadow-lg shadow-gold/20 transition-all hover:bg-gold-bright"
            >
              Go home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold hover:bg-gold-muted hover:text-gold-bright transition-colors"
            >
              Contact the venue
            </Link>
          </div>
        </div>
      </main>
      <footer className="border-t border-gold-soft py-6 text-center text-xs text-muted-dim">
        Demo site built by Vertex Studio
      </footer>
    </div>
  );
}
