import type { Dictionary } from "@/i18n/dictionaries/fr";
import { LabSection } from "./LabSection";

/** The fit on one side, and what the lab is not, so nobody buys the wrong thing. */
export function LabAudience({ copy }: { copy: Dictionary["lab"]["audience"] }) {
  return (
    <LabSection eyebrow={copy.eyebrow} title={copy.title} intro={copy.who}>
      <h3 className="text-xl font-semibold">{copy.notTitle}</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {copy.not.map((item) => (
          <li key={item} className="grid grid-cols-[1rem_1fr] gap-2 text-mist">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1.5 size-3">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </LabSection>
  );
}
