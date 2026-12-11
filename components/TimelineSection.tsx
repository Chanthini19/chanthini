import { BriefcaseIcon, GraduationIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";

export function TimelineSection() {
  return (
    <section id="growth" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              Professional Growth
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-secondary)] sm:text-base">
              Academic qualifications and higher-education teaching appointments.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Education Column */}
            <div className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-mint)] p-6 sm:p-8">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-badge-dark)] text-[var(--accent)]">
                  <GraduationIcon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                  Education
                </h3>
              </div>

              <ol className="relative mt-7 space-y-5 border-l-2 border-[var(--border-subtle)] pl-5">
                {profile.education.map((edu) => (
                  <li key={`${edu.degree}-${edu.year}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[27px] top-4 h-3 w-3 rounded-full border-2 border-[var(--bg-card-elevated)] bg-[var(--ink-primary)]"
                    />
                    <div className="rounded-[var(--radius-tile)] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[var(--bg-mint)] px-3 py-0.5 font-mono text-xs font-bold text-[var(--ink-primary)]">
                          {edu.year}
                        </span>
                        {edu.score && (
                          <span className="font-mono text-xs font-bold text-[var(--ink-secondary)]">
                            Score: {edu.score}
                          </span>
                        )}
                      </div>
                      <h4 className="mt-2.5 text-base font-extrabold text-[var(--ink-primary)]">
                        {edu.degree}
                      </h4>
                      <p className="mt-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                        {edu.institution}
                      </p>
                      {edu.thesis && (
                        <p className="mt-2 border-t border-[var(--border-card)] pt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                          <span className="font-semibold text-[var(--ink-secondary)]">
                            Research Title:{" "}
                          </span>
                          {edu.thesis}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Experience Column */}
            <div className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-mint)] p-6 sm:p-8">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-badge-dark)] text-[var(--accent)]">
                  <BriefcaseIcon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                  Teaching Experience
                </h3>
              </div>

              <ol className="relative mt-7 space-y-5 border-l-2 border-[var(--border-subtle)] pl-5">
                {profile.experience.map((exp) => (
                  <li key={`${exp.institution}-${exp.period}`} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[27px] top-4 h-3 w-3 rounded-full border-2 border-[var(--bg-card-elevated)] ${
                        exp.isCurrent ? "bg-[var(--accent-strong)]" : "bg-[var(--ink-primary)]"
                      }`}
                    />
                    <div className="rounded-[var(--radius-tile)] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[var(--bg-mint)] px-3 py-0.5 font-mono text-xs font-bold text-[var(--ink-primary)]">
                          {exp.period}
                        </span>
                        {exp.isCurrent && (
                          <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--accent-ink)]">
                            Current
                          </span>
                        )}
                      </div>
                      <h4 className="mt-2.5 text-base font-extrabold text-[var(--ink-primary)]">
                        {exp.role}
                      </h4>
                      <p className="mt-0.5 text-xs font-semibold text-[var(--ink-secondary)]">
                        {exp.institution}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{exp.location}</p>
                      <p className="mt-2 border-t border-[var(--border-card)] pt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {exp.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
