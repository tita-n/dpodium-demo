"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "+2348064976977";

const navLinks = [
  { label: "Halls & Spaces", href: "/halls" },
  { label: "Why D'Podium", href: "/why" },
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
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-charcoal-800/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-charcoal-700/50"
            : "bg-charcoal-800/80 backdrop-blur-sm border-b border-charcoal-700/30"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="D'Podium International Event Centre — Home"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-8 w-8 shrink-0 text-gold"
              aria-hidden="true"
              fill="none"
            >
              <rect width="32" height="32" rx="6" fill="currentColor" fillOpacity="0.15" />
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
            <span className="hidden font-heading text-lg font-semibold tracking-tight text-white sm:block">
              D&apos;Podium
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 sm:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded transition-colors px-3 py-2 text-sm font-medium text-charcoal-200 hover:text-white hover:bg-charcoal-700/50 focus-visible:outline-2 focus-visible:outline-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2 text-sm font-semibold text-charcoal-900 hover:bg-gold-light transition-colors focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
            >
              Plan your event
            </Link>
            <a
              href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20event%20venue.`}
              className="inline-flex items-center justify-center rounded-full border border-gold/50 px-4 py-2 text-sm font-semibold text-gold hover:bg-gold-muted transition-colors focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Call or WhatsApp ${PHONE}`}
            >
              <svg viewBox="0 0 24 24" className="mr-1.5 h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
                <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
              </svg>
              Call / WhatsApp
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md text-charcoal-200 hover:bg-charcoal-700/50 sm:hidden focus-visible:outline-2 focus-visible:outline-gold"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6L18 18M6 18L18 6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-charcoal-900 transition-transform duration-300 ease-in-out sm:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        {/* Drawer panel */}
        <nav
          className="relative flex flex-col pt-20 pb-8 px-4 sm:px-6"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto max-w-7xl">
            {/* Mobile CTA row */}
            <div className="mb-6 flex gap-3">
              <Link
                href="/contact"
                className="flex-1 inline-flex items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-charcoal-900 hover:bg-gold-light transition-colors"
              >
                Plan your event
              </Link>
              <a
                href={`https://wa.me/${PHONE_CLEAN}?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20your%20event%20venue.`}
                className="flex-1 inline-flex items-center justify-center rounded-full border border-gold/50 px-5 py-3 text-sm font-semibold text-gold hover:bg-gold-muted transition-colors"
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
                    className="block rounded bg-charcoal-800/60 px-4 py-3 text-base font-medium text-charcoal-200 hover:bg-charcoal-700/60 hover:text-white transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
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
