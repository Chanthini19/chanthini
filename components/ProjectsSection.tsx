"use client";

import { useState } from "react";
import { ArrowDownIcon, ArrowUpRightIcon, SparkAiIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { profile, type ResearchItem } from "@/data/profile";

type FilterKind = "all" | "patent" | "journal" | "conference" | "communicated";

const filterOptions: { id: FilterKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "patent", label: "Patents" },
  { id: "journal", label: "Journals" },
  { id: "conference", label: "Conferences" },
  { id: "communicated", label: "Communicated" },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKind>("all");
  const [showAll, setShowAll] = useState(false);

  const featuredPatents = profile.projects.filter((item) => item.kind === "patent");

  const filteredItems = profile.projects.filter((item) => {
    if (filter === "all") return true;
    return item.kind === filter;
  });

  const visibleItems = showAll || filter !== "all" ? filteredItems : filteredItems.slice(0, 6);

  return (
    <section id="research" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Centered header matching the Case Study band in the reference */}
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Research &amp; Patents
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              Peer-reviewed journal articles, international conference proceedings, and applied AI patent filings.
            </p>
            <a
              href="#publications-list"
              aria-label="Scroll to full publications list"
              className="mt-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-primary)] transition-transform duration-200 hover:translate-y-0.5 hover:border-[var(--accent)]"
            >
              <ArrowDownIcon className="h-5 w-5" />
            </a>
          </div>

          {/* Two featured Patent cards inside a soft mint showcase frame */}
          <div className="mt-8 rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-mint)] p-4 sm:p-6">
            <div className="grid gap-5 md:grid-cols-2">
              {featuredPatents.map((patent, index) => (
                <article
                  key={patent.id}
                  className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-6 shadow-xs transition-transform duration-200 hover:-translate-y-1"
                >
                  <div>
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-4 ${
                        index === 0 ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "bg-[var(--bg-mint)] text-[var(--ink-primary)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.08em]">
                        <SparkAiIcon className="h-4 w-4" />
                        {patent.badge}
                      </span>
                      {patent.identifier && (
                        <span className="rounded-full bg-[var(--bg-card-elevated)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--ink-primary)]">
                          {patent.identifier}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold leading-snug text-[var(--ink-primary)] sm:text-xl">
                      {patent.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                      {patent.authors}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-card)] pt-4">
                    <span className="text-xs font-semibold text-[var(--ink-secondary)]">
                      {patent.venue}
                    </span>
                    <span className="rounded-full bg-[var(--bg-mint)] px-3 py-1 font-mono text-xs font-semibold text-[var(--ink-primary)]">
                      Filed {patent.year}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Academic Project Guidance + Filterable Publications List */}
          <div id="publications-list" className="mt-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
                  Publications &amp; Academic Guidance
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {profile.subjectsHandled.projectGuidance}
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter research items">
                {filterOptions.map((item) => {
                  const active = filter === item.id;
                  const count =
                    item.id === "all"
                      ? profile.projects.length
                      : profile.projects.filter((p) => p.kind === item.id).length;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFilter(item.id);
                        setShowAll(false);
                      }}
                      aria-pressed={active}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                        active
                          ? "bg-[var(--cta-bg)] text-[var(--cta-ink)]"
                          : "border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-primary)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {item.label} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {visibleItems.map((item: ResearchItem) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-[var(--radius-tile)] border border-[var(--border-card)] bg-[var(--bg-card-elevated)] p-5 transition-colors hover:border-[var(--accent)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[var(--bg-mint)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-primary)]">
                        {item.badge}
                      </span>
                      <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                        {item.year}
                      </span>
                    </div>

                    <h4 className="mt-3 text-base font-bold leading-snug text-[var(--ink-primary)]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {item.authors}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-card)] pt-3 text-xs text-[var(--ink-muted)]">
                    <span className="line-clamp-2 font-medium text-[var(--ink-secondary)]">
                      {item.venue}
                    </span>
                    <div className="flex items-center gap-2">
                      {item.identifier && (
                        <span className="rounded-md bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px]">
                          {item.identifier}
                        </span>
                      )}
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-bold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-strong)]"
                        >
                          DOI
                          <ArrowUpRightIcon className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filter === "all" && filteredItems.length > 6 && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-mint)]"
                >
                  {showAll
                    ? "Show fewer items"
                    : `Show all ${filteredItems.length} research & patent items`}
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
