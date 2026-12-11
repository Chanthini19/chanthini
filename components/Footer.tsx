import { BrandMarkIcon } from "@/components/Icons";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-auto bg-[var(--accent)] text-[var(--accent-ink)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs font-bold sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <BrandMarkIcon className="h-6 w-6" />
          <span>
            {profile.name} · {profile.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href="#about" className="hover:underline">
            About
          </a>
          <a href="#research" className="hover:underline">
            Research
          </a>
          <a href="#skills" className="hover:underline">
            Skills
          </a>
          <a href="#growth" className="hover:underline">
            Growth
          </a>
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
