import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { TrackedLink } from "../TrackedLink";

/** Last call: back to the diagnostic, or see a guardrail act in the sandbox. */
export function LabClosing({ locale, copy }: { locale: Locale; copy: Dictionary["lab"]["closing"] }) {
  return (
    <section className="border-t border-line bg-night py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="panel max-w-3xl rounded-lg p-8 sm:p-12">
          <h2 className="text-[length:var(--text-section)] leading-[var(--text-section--line-height)] font-semibold">
            {copy.title}
          </h2>
          <p className="mt-4 max-w-xl text-mist">{copy.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TrackedLink href={`/${locale}#diagnostic`} target="diagnostic" className="btn-primary">
              {copy.primaryCta}
            </TrackedLink>
            <TrackedLink href={`/${locale}#sandbox`} target="sandbox" className="btn-secondary">
              {copy.secondaryCta}
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
