import type { Dictionary } from "@/i18n/dictionaries/fr";
import { LabSection } from "./LabSection";

/** Native disclosure widgets: every answer is in the DOM for search engines, no script needed. */
export function LabFaq({ copy }: { copy: Dictionary["lab"]["faq"] }) {
  return (
    <LabSection eyebrow={copy.eyebrow} title={copy.title}>
      <div className="border-t border-line">
        {copy.items.map((item) => (
          <details key={item.question} className="border-b border-line py-5">
            <summary className="cursor-pointer font-semibold">{item.question}</summary>
            <p className="mt-3 max-w-3xl text-mist">{item.answer}</p>
          </details>
        ))}
      </div>
    </LabSection>
  );
}
