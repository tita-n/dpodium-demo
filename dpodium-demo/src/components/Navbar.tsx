"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "2348064976977";

const navLinks = [
  { label: "Halls and spaces", href: "/halls" },
  { label: "Why D&Podium", href: "/why" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-ink/95 backdrop-blur-sm border-b border-brass-soft"
            : "bg-ink/80 backdrop-blur-sm border-b border-brass-soft"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-5 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="D&Podium International Event Centre — Home"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 shrink-0 text-brass"
              aria-hidden="true"
              fill="none"
            >
              <rect width="32" height="32" rx="5" fill="currentColor" fillOpacity="0.12" />
              <path
                d="M8 26V14L16 8L24 14V26"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 26V17L16 13L20 17V26"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.7"
              />
            </svg>
            <span className="hidden font-display text-lg tracking-tight text-bone sm:block">
              D&apos;Podium
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 sm:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-sm px-3 py-1.5 text-sm font-medium text-bone-soft transition-colors hover:text-bone hover:underline hover:underline-offset-4 hover:decoration-brass focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
              >
                {link.label.replace("&", "&")}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-brass px-5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-bone hover:text-wine-2 focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
            >
              Plan your event
            </Link>
            <a
              href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20D%27Podium%20International%20Event%20Centre.`}
              className="inline-flex items-center justify-center rounded-sm border-2 border-brass-line px-3.5 py-1.5 text-sm font-semibold text-brass transition-colors hover:bg-brass hover:border-brass hover:text-ink focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Call or WhatsApp ${PHONE}`}
            >
              <svg viewBox="0 0 24 24" className="mr-1.5 h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
                <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
              </svg>
              <span className="hidden sm:inline">Call / WhatsApp</span>
              <span className="sm:hidden">Call</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-sm text-bone-soft hover:bg-ink-2 sm:hidden focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6L18 18M6 18L18 6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-ink/95 transition-transform duration-300 ease-in-out sm:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        <nav
          className="relative flex flex-col pt-16 pb-8 px-5 sm:px-6"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto max-w-[1120px]">
            {/* Mobile CTA row */}
            <div className="mb-6 flex gap-3">
              <Link
                href="/contact"
                className="flex-1 inline-flex items-center justify-center rounded-sm bg-brass px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-bone hover:text-wine-2"
              >
                Plan your event
              </Link>
              <a
                href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20D%27Podium%20International%20Event%20Centre.`}
                className="flex-1 inline-flex items-center justify-center rounded-sm border-2 border-brass-line px-5 py-3 text-sm font-semibold text-brass transition-colors hover:bg-brass hover:border-brass hover:text-ink"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" className="mr-1.5 h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                </svg>
                WhatsApp
              </a>
            </div>

            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-sm bg-ink-2/60 px-4 py-3 text-base font-medium text-bone-soft transition-colors hover:bg-ink-2 hover:text-bone hover:underline hover:underline-offset-4 hover:decoration-brass"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label.replace("&", "&")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </>
  );
}
