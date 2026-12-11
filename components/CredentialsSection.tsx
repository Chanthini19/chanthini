"use client";

import { useState } from "react";
import { AwardIcon, BookIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";

type ActivityTab = "resource" | "workshops" | "fdps";

export function CredentialsSection() {
  const [activeTab, setActiveTab] = useState<ActivityTab>("resource");
  const [expandedFdps, setExpandedFdps] = useState(false);

  const resourcePersonItems = profile.webinarsAndFdps.filter(
    (item) => item.category === "Resource Person"
  );

  const currentItems =
    activeTab === "resource"
      ? resourcePersonItems
      : activeTab === "workshops"
        ? profile.workshopsAndConferences
        : expandedFdps
          ? profile.webinarsAndFdps
          : profile.webinarsAndFdps.slice(0, 8);

  return (
    <section
      id="credentials"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-mint-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Achievements & Awards */}
            <div>
              <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--accent-ink)]">
                Honors &amp; Awards
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                Achievements
              </h2>

              <div className="mt-5 space-y-3.5">
                {profile.achievements.map((item) => (
                  <article
                    key={item.title}
                    className="flex items-start gap-4 rounded-[var(--radius-tile)] border border-[var(--border-card)] bg-[var(--bg-card-elevated)] p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-mint)] text-[var(--ink-primary)]">
                      <AwardIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-extrabold text-[var(--ink-primary)]">
                          {item.title}
                        </h3>
                        {item.year && (
                          <span className="rounded-full bg-[var(--bg-mint)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--ink-primary)]">
                            {item.year}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Certifications / Online Courses */}
            <div>
              <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--accent-ink)]">
                Continuous Learning
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                Certifications &amp; Online Courses
              </h2>

              <div className="mt-5 space-y-3.5">
                {profile.certifications.map((cert) => (
                  <article
                    key={cert.title}
                    className="flex items-start gap-4 rounded-[var(--radius-tile)] border border-[var(--border-card)] bg-[var(--bg-card-elevated)] p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bg-mint)] text-[var(--ink-primary)]">
                      <BookIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-extrabold text-[var(--ink-primary)]">
                          {cert.title}
                        </h3>
                        <span className="rounded-full bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--ink-secondary)]">
                          {cert.date}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                        {cert.provider}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Workshops, Conferences, Resource Person & FDPs */}
          <div className="mt-12 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-6 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                  Conferences, Workshops &amp; Faculty Development
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  Invited Resource Person talks, national/international workshops, and 37 online FDPs &amp; webinars.
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Academic development records"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "resource"}
                  onClick={() => setActiveTab("resource")}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    activeTab === "resource"
                      ? "bg-[var(--cta-bg)] text-[var(--cta-ink)]"
                      : "border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-primary)] hover:border-[var(--accent)]"
                  }`}
                >
                  Resource Person ({resourcePersonItems.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "workshops"}
                  onClick={() => setActiveTab("workshops")}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    activeTab === "workshops"
                      ? "bg-[var(--cta-bg)] text-[var(--cta-ink)]"
                      : "border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-primary)] hover:border-[var(--accent)]"
                  }`}
                >
                  Workshops &amp; Conferences ({profile.workshopsAndConferences.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "fdps"}
                  onClick={() => setActiveTab("fdps")}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    activeTab === "fdps"
                      ? "bg-[var(--cta-bg)] text-[var(--cta-ink)]"
                      : "border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-primary)] hover:border-[var(--accent)]"
                  }`}
                >
                  FDPs &amp; Webinars ({profile.webinarsAndFdps.length})
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {currentItems.map((entry) => (
                <div
                  key={`${entry.category}-${entry.id}`}
                  className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--bg-mint)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--ink-primary)]">
                      {entry.category}
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {entry.date}
                    </span>
                  </div>
                  <h4 className="mt-2 text-sm font-bold leading-snug text-[var(--ink-primary)]">
                    {entry.title}
                  </h4>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    {entry.organizer}
                  </p>
                </div>
              ))}
            </div>

            {activeTab === "fdps" && profile.webinarsAndFdps.length > 8 && (
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setExpandedFdps((prev) => !prev)}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-mint)]"
                >
                  {expandedFdps
                    ? "Show recent 8 FDPs & Webinars"
                    : `View all ${profile.webinarsAndFdps.length} FDPs & Webinars`}
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
