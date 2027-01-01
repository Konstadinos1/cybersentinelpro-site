import type { Dictionary } from "@/i18n/dictionaries/fr";
import { LabSection } from "./LabSection";

/** Four numbered steps along a rule, in reading order on every breakpoint. */
export function LabProcess({ copy }: { copy: Dictionary["lab"]["process"] }) {
  return (
    <LabSection eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro}>
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {copy.steps.map((step, index) => (
          <li key={step.name} className="border-t border-line-strong pt-5">
            <p className="hud-text text-ice">{`${index + 1} / ${copy.steps.length}`}</p>
            <h3 className="mt-2 text-xl font-semibold">{step.name}</h3>
            <p className="mt-3 text-mist">{step.body}</p>
          </li>
        ))}
      </ol>
    </LabSection>
  );
}
