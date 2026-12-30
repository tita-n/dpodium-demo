"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PHONE = "+234 806 497 6977";
const PHONE_CLEAN = "2348064976977";
const ADDRESS = "31b Aromire Ave, Ikeja, 101233, Lagos, Nigeria";
const WA_ENQUIRY =
  "Hi, I would like to enquire about D'Podium International Event Centre. " +
  "Here are my details:";

const EVENT_TYPES = [
  "Wedding reception",
  "Birthday party",
  "Corporate event",
  "Social party",
  "Other",
];

interface FormState {
  status: "idle" | "submitting" | "sent" | "error";
  message: string;
  encodedMsg: string;
}

function useFormState() {
  const [state, setState] = useState<FormState>({
    status: "idle",
    message: "",
    encodedMsg: "",
  });

  const update = (next: Partial<FormState>) =>
    setState((prev) => ({ ...prev, ...next }));
  return { state, update };
}

const FIELD = [
  "w-full rounded-sm border border-brass-line bg-ink px-4 py-3 text-sm text-bone",
  "placeholder:text-muted-2 transition-colors",
  "focus:border-brass focus:outline-none focus:shadow-sm",
].join(" ");

export default function ContactPage() {
  const { state, update } = useFormState();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    eventType: "",
    date: "",
    guests: "",
    message: "",
  });

  const set = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      update({ status: "error", message: "Please enter your name and phone number." });
      return;
    }

    update({ status: "submitting" });

    const body = [
      WA_ENQUIRY,
      "",
      "Name: " + (form.name.trim() || ""),
      "Phone: " + (form.phone.trim() || ""),
      "Event type: " + (form.eventType || ""),
      "Date: " + (form.date || ""),
      "Guests: " + (form.guests || ""),
      "Message: " + (form.message.trim() || ""),
    ].join("\n");

    const encoded = encodeURIComponent(body);
    const url = `https://wa.me/${PHONE_CLEAN}?text=${encoded}`;

    update({
      status: "sent",
      message: "Your enquiry is ready. WhatsApp will open in a new tab — send it to D&apos;Podium.",
      encodedMsg: url,
    });

    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
    }, 300);
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        {/* Header */}
        <section className="bg-ink border-b border-brass-soft pt-20 sm:pt-24 pb-12 sm:pb-16 lg:pb-24">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-[-0.02] text-bone">
              Contact D&apos;Podium
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted max-w-[48em]">
              Send an enquiry through WhatsApp, call or visit the venue on Aromire Avenue.
            </p>
          </div>
        </section>

        {/* Body */}
        <section aria-label="Enquiry form and contact details" className="flex-1">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-5">
              {/* Form column */}
              <div className="lg:col-span-3">
                <div className="bg-ink-2 border border-brass-line rounded-sm p-6 sm:p-8">
                  <h2 className="font-display text-2xl sm:text-3xl text-bone">
                    Send an enquiry
                  </h2>
                  <p className="mt-2 text-base text-muted">
                    Fill this in and we will open a WhatsApp chat with your message pre-filled.
                    You can then send it to D&apos;Podium directly.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Event enquiry form"
                    className="mt-8 space-y-6"
                  >
                    {/* Name + phone row */}
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-sm font-medium text-brass"
                        >
                          Your name{" "}
                          <span className="text-muted-2">(required)</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.name}
                          onChange={set("name")}
                          placeholder="e.g. Adeola Okonkwo"
                          className={FIELD}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-medium text-brass"
                        >
                          Phone{" "}
                          <span className="text-muted-2">(required)</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={form.phone}
                          onChange={set("phone")}
                          placeholder="+234 806 497 6977"
                          className={FIELD}
                        />
                      </div>
                    </div>

                    {/* Event type */}
                    <div>
                      <label
                        htmlFor="eventType"
                        className="mb-1.5 block text-sm font-medium text-brass"
                      >
                        Event type
                      </label>
                      <select
                        id="eventType"
                        value={form.eventType}
                        onChange={set("eventType")}
                        className={`${FIELD} appearance-none`}
                      >
                        <option value="">Select one…</option>
                        {EVENT_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    {/* Date + guests row */}
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="date"
                          className="mb-1.5 block text-sm font-medium text-brass"
                        >
                          Event date
                        </label>
                        <input
                          id="date"
                          type="date"
                          value={form.date}
                          onChange={set("date")}
                          className={FIELD}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="guests"
                          className="mb-1.5 block text-sm font-medium text-brass"
                        >
                          Expected guests
                        </label>
                        <input
                          id="guests"
                          type="number"
                          min="1"
                          max="9999"
                          inputMode="numeric"
                          value={form.guests}
                          onChange={set("guests")}
                          placeholder="Number of guests"
                          className={FIELD}
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-brass"
                      >
                        Your message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={set("message")}
                        placeholder="Anything you'd like D&apos;Podium to know — layout, catering, timing…"
                        className={`${FIELD} resize-y`}
                      />
                    </div>

                    {/* Status messages */}
                    {state.status === "error" && (
                      <div
                        className="rounded-sm border border-wine text-sm text-wine"
                        role="alert"
                      >
                        {state.message}
                      </div>
                    )}
                    {state.status === "sent" && (
                      <div
                        className="rounded-sm border border-brass-line bg-ink-2 px-5 py-4 text-sm text-bone"
                        role="status"
                      >
                        <p className="font-medium text-bone">Enquiry ready</p>
                        <p className="mt-1 text-muted">{state.message}</p>
                        <p className="mt-2 text-xs text-muted-2">
                          If WhatsApp did not open, copy this link and paste it into your browser:
                          <br />
                          <a
                            href={state.encodedMsg}
                            className="mt-1 inline-block underline focus:outline-2 focus:outline-brass"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {state.encodedMsg}
                          </a>
                        </p>
                      </div>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={state.status === "submitting" || state.status === "sent"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-brass px-6 py-3.5 text-sm font-semibold text-ink shadow-sm shadow-brass/20 transition-colors hover:bg-bone hover:text-wine-2 focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {state.status === "submitting" ? (
                        <>
                          <svg
                            className="animate-spin h-4 w-4 shrink-0"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            fill="none"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Opening WhatsApp…
                        </>
                      ) : state.status === "sent" ? (
                        <>
                          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          Sent — check WhatsApp
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                          </svg>
                          Send enquiry via WhatsApp
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>

              {/* Side column */}
              <aside className="lg:col-span-2 space-y-6">
                {/* Call / WhatsApp card */}
                <div className="bg-ink-2 border border-brass-line rounded-sm p-6 sm:p-8">
                  <h2 className="font-display text-xl text-bone">
                    Call or WhatsApp
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Available on WhatsApp and by phone.
                  </p>
                  <div className="mt-5 space-y-3">
                    <a
                      href={`tel:${PHONE_CLEAN}`}
                      className="inline-flex items-center justify-center gap-3 rounded-sm border-2 border-brass-line bg-ink px-5 py-3.5 text-sm font-semibold text-brass transition-colors hover:bg-brass hover:border-brass hover:text-ink focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.11 19.11 0 01-8.63 1.04 19.11 19.11 0 01-6.78-2.74 19.09 19.09 0 01-2.74-6.79A19.11 19.11 0 012.12 7.82 2 2 0 014.11 5.83v-3a2 2 0 012.18-2 19.11 19.11 0 018.63-1.04 19.11 19.11 0 016.78 2.74 19.09 19.09 0 012.74 6.79A19.11 19.11 0 0119.88 16.18 2 2 0 0122 16.92z" />
                      </svg>
                      {PHONE}
                    </a>
                    <a
                      href={`https://wa.me/${PHONE_CLEAN}`}
                      className="inline-flex items-center justify-center gap-3 rounded-sm border border-brass-line bg-ink px-5 py-3.5 text-sm font-semibold text-brass transition-colors hover:bg-brass hover:border-brass hover:text-ink focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.17-.65-.171-.95-.022l-2.124.848-1.567-.557-1.085 1.085 1.567 1.567 1.085-1.085 2.124.848c.297.17.65.171.95.022l2.124-.848 1.567.557-1.085-1.085-1.567-1.567-1.085 1.085zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                      </svg>
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                {/* Address card */}
                <div className="bg-ink-2 border border-brass-line rounded-sm p-6 sm:p-8">
                  <h2 className="font-display text-xl text-bone">
                    Visit us
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Open 24 hours. Easy to find on Aromire Avenue.
                  </p>
                  <address
                    className="mt-4 not-italic text-base text-bone"
                    style={{ fontStyle: "normal" }}
                  >
                    {ADDRESS}
                    <br />
                    Lagos, Nigeria
                  </address>
                </div>

                {/* Map card — dark, no white frame */}
                <div className="bg-ink-2 border border-brass-line rounded-sm overflow-hidden">
                  <div className="aspect-[4/3] w-full">
                    <iframe
                      title="D&apos;Podium International Event Centre location on Google Maps"
                      src="https://maps.google.com/maps?q=31b+Aromire+Ave,+Ikeja,+Lagos,+Nigeria&output=embed"
                      className="h-full w-full border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      style={{ minHeight: "280px", background: "#14100F" }}
                    />
                  </div>
                  <p className="mt-3 text-xs text-muted text-center">
                    Map: 31b Aromire Ave, Ikeja, Lagos.{" "}
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        "D'Podium International Event Centre, Ikeja"
                      )}`}
                      className="underline focus:outline-2 focus:outline-brass"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
