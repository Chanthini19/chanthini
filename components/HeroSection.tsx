import Image from "next/image";
import { profile } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-mint)]"
    >
      {/* Diagonal lime geometric slash matching the UI reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] bg-[var(--accent)] lg:block"
        style={{ clipPath: "polygon(34% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[var(--accent)]/60 lg:hidden"
        style={{ clipPath: "polygon(0 55%, 100% 0, 100% 100%, 0% 100%)" }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--accent-ink)] shadow-xs">
            {profile.about.greeting}
          </span>

          <h1 className="mt-5 text-4xl font-extrabold uppercase leading-[1.03] tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-6xl">
            Dr. P.Chanthini
          </h1>

          <p className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-[var(--ink-primary)] sm:text-lg">
            {profile.headline}
          </p>
          <p className="mt-1.5 max-w-xl text-sm font-medium text-[var(--ink-secondary)]">
            {profile.institution}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#research"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--cta-bg)] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[var(--cta-ink)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--cta-hover)]"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[var(--ink-primary)] bg-transparent px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:bg-[var(--ink-primary)] hover:text-[var(--bg-page)]"
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="relative flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative h-64 w-64 rounded-full border-[6px] border-[var(--bg-card-elevated)] bg-[var(--bg-card-elevated)] shadow-[var(--shadow-card)] sm:h-80 sm:w-80">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              fill
              preload
              sizes="(max-width: 640px) 256px, 320px"
              className="rounded-full object-cover object-[50%_20%]"
            />
          </div>
          <p className="mt-4 rounded-full bg-[var(--bg-card-elevated)]/90 px-4 py-1.5 font-mono text-xs font-medium tracking-tight text-[var(--ink-primary)] shadow-xs backdrop-blur-xs">
            Ph.D. Computer Science · University of Madras
          </p>
        </div>
      </div>
    </section>
  );
}
