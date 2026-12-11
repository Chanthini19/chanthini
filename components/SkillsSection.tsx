import { BookIcon, CodeIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-mint-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--accent-ink)]">
                Technical Proficiency
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                Software Stack &amp; Subjects Handled
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
              Programming languages, databases, web technologies, and computer science courses taught across undergraduate and postgraduate cohorts.
            </p>
          </div>

          {/* 4-column card grid inspired by the "Services I Provide" band in the reference */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.skills.map((group, index) => {
              const highlighted = index === 2;
              return (
                <article
                  key={group.category}
                  className={`flex flex-col justify-between rounded-[var(--radius-card)] border p-6 transition-transform duration-200 hover:-translate-y-1 ${
                    highlighted
                      ? "border-transparent bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                      : "border-[var(--border-card)] bg-[var(--bg-card-elevated)] text-[var(--ink-primary)]"
                  }`}
                >
                  <div>
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                        highlighted
                          ? "bg-[var(--bg-card-elevated)] text-[var(--ink-primary)]"
                          : "bg-[var(--bg-mint)] text-[var(--ink-primary)]"
                      }`}
                    >
                      <CodeIcon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold tracking-tight">
                      {group.category}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            highlighted
                              ? "bg-[var(--bg-card-elevated)]/90 text-[var(--ink-primary)]"
                              : "border border-[var(--border-subtle)] bg-[var(--bg-mint-subtle)] text-[var(--ink-primary)]"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Subjects Handled (Programming Papers & Theory Subjects) */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-[var(--radius-card)] border border-[var(--border-card)] bg-[var(--bg-card-elevated)] p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-mint)] text-[var(--ink-primary)]">
                  <CodeIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[var(--ink-primary)]">
                    Programming Papers Handled
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Practical &amp; laboratory instruction
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.subjectsHandled.programming.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)]"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-[var(--border-card)] bg-[var(--bg-card-elevated)] p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-mint)] text-[var(--ink-primary)]">
                  <BookIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold text-[var(--ink-primary)]">
                    Theory Subjects Handled
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Core computer science curriculum
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.subjectsHandled.theory.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)]"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
