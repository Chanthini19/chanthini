"use client";

import { useState, type FormEvent } from "react";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-mint)] p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--accent-ink)]">
                    Contact Me
                  </span>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                    Let&apos;s Collaborate &amp; Connect
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    Open to academic collaborations, guest lectures, faculty development sessions, and student research mentorship.
                  </p>
                </div>

                <div className="mt-8 space-y-4">
                  <a
                    href={`tel:${profile.contact.phone}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 transition-colors hover:border-[var(--accent)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-mint)] text-[var(--ink-primary)]">
                      <PhoneIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        Phone
                      </span>
                      <span className="font-mono text-sm font-bold text-[var(--ink-primary)]">
                        {profile.contact.phone}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 transition-colors hover:border-[var(--accent)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-mint)] text-[var(--ink-primary)]">
                      <MailIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        Email
                      </span>
                      <span className="block truncate text-sm font-bold text-[var(--ink-primary)]">
                        {profile.contact.email}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-mint)] text-[var(--ink-primary)]">
                      <MapPinIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        Campus Location
                      </span>
                      <span className="text-sm font-bold text-[var(--ink-primary)]">
                        {profile.contact.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right UI-only Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-6 shadow-xs sm:p-8"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setSubmitted(false);
                        }}
                        placeholder="Dr. / Prof. / Student Name"
                        className="min-h-11 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setSubmitted(false);
                        }}
                        placeholder="name@institution.edu"
                        className="min-h-11 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]"
                    >
                      Topic
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="Research collaboration, invited lecture, or student guidance"
                      className="min-h-11 w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                    />
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="Write your message here..."
                      className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                    />
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[var(--ink-muted)]">
                      For direct inquiries, please email{" "}
                      <a
                        href={`mailto:${profile.contact.email}`}
                        className="font-semibold text-[var(--ink-primary)] underline"
                      >
                        {profile.contact.email}
                      </a>
                      .
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--cta-bg)] px-7 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)]"
                    >
                      Send Message
                    </button>
                  </div>

                  {submitted && (
                    <div
                      role="status"
                      className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-mint)] px-4 py-3 text-xs font-semibold text-[var(--ink-primary)]"
                    >
                      Thank you for your note! This preview form does not dispatch emails yet — please reach out directly via{" "}
                      <a href={`mailto:${profile.contact.email}`} className="underline">
                        {profile.contact.email}
                      </a>{" "}
                      or{" "}
                      <a href={`tel:${profile.contact.phone}`} className="underline">
                        {profile.contact.phone}
                      </a>
                      .
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
