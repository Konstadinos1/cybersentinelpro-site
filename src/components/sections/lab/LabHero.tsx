import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { TrackedLink } from "../TrackedLink";

/** Compact hero: the diagnostic is the primary conversion, the notebook the secondary read. */
export function LabHero({ locale, copy }: { locale: Locale; copy: Dictionary["lab"] }) {
  return (
    <section id="top" className="border-b border-line bg-night pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-[44rem]">
          <p className="hud-text text-ice">{copy.eyebrow}</p>
          <h1 className="mt-4 text-[length:var(--text-display)] leading-[var(--text-display--line-height)] font-semibold">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg text-mist">{copy.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <TrackedLink href={`/${locale}#diagnostic`} target="diagnostic" className="btn-primary">
              {copy.primaryCta}
            </TrackedLink>
            <a href="#notebook" className="btn-secondary">
              {copy.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
