"use client";

import Image from "next/image";
import { useState } from "react";
import { BioIcon, IotIcon, NeuralIcon, SparkAiIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";

const interestIcons = [NeuralIcon, BioIcon, IotIcon, SparkAiIcon];

export function AboutSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeInterest = profile.areasOfInterest[selectedIndex];

  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left portrait card with dark badge matching reference */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-card)] bg-[var(--bg-card)] shadow-[var(--shadow-card)]">
                <div className="relative aspect-[4/3] w-full sm:aspect-[5/4]">
                  <Image
                    src={profile.photo.src}
                    alt={profile.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-[50%_22%]"
                  />
                </div>
                <div className="bg-[var(--bg-badge-dark)] px-6 py-4 text-[var(--ink-badge-dark)]">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl font-extrabold tracking-tight text-[var(--accent)]">
                      {profile.about.badgeTitle}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] opacity-85">
                      {profile.about.badgeSubtitle}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right bio and 4 Areas of Interest tiles */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-[var(--accent-ink)]">
                About Me!
              </span>

              <p className="mt-5 text-base font-medium leading-relaxed text-[var(--ink-primary)] sm:text-lg">
                {profile.about.objective}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {profile.about.summary}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {profile.areasOfInterest.map((area, index) => {
                  const Icon = interestIcons[index % interestIcons.length];
                  const isActive = selectedIndex === index;
                  return (
                    <button
                      key={area.title}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-pressed={isActive}
                      className={`group flex flex-col items-center justify-center rounded-[var(--radius-tile)] border p-4 text-center transition-all duration-200 ${
                        isActive
                          ? "border-transparent bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                          : "border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-primary)] hover:border-[var(--accent)]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                      <span className="mt-2.5 text-xs font-bold leading-snug">
                        {area.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-mint-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                <span className="font-bold text-[var(--ink-primary)]">
                  {activeInterest.title}:{" "}
                </span>
                {activeInterest.description}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
