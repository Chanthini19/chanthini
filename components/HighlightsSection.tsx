import { AwardIcon, BookIcon, SparkAiIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";

const pillarIcons = [BookIcon, SparkAiIcon, AwardIcon];

export function HighlightsSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--accent-ink)]">
                What I Do Best
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                Teaching, Research &amp; Student Mentorship
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
              Combining team learning, e-learning, and bio-inspired artificial intelligence research across undergraduate and postgraduate computer science programs.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {profile.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col items-center rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-mint)] p-7 text-center transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--ink-primary)] shadow-xs">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="mt-4 rounded-full bg-[var(--bg-card-elevated)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--ink-secondary)]">
                    {pillar.metric}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold tracking-tight text-[var(--ink-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
