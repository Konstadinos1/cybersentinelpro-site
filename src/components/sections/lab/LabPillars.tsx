import type { Dictionary } from "@/i18n/dictionaries/fr";
import { LabSection } from "./LabSection";

type Pillar = Dictionary["lab"]["pillars"]["items"][number];

const PADDING_WIDTH = 2;

function PillarCard({ item, index }: { item: Pillar; index: number }) {
  return (
    <article className="panel rounded-lg p-6 sm:p-8">
      <p className="hud-text text-ice">{String(index + 1).padStart(PADDING_WIDTH, "0")}</p>
      <h3 className="mt-2 text-2xl font-semibold">{item.name}</h3>
      <p className="mt-4 text-mist">{item.body}</p>
      <p className="mt-6 text-sm font-semibold">{item.listLabel}</p>
      <ul className="mt-2 space-y-2">
        {item.list.map((entry) => (
          <li key={entry} className="grid grid-cols-[1rem_1fr] gap-2">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1.5 size-3 text-ice">
              <path d="M8 1 15 8 8 15 1 8Z" fill="currentColor" />
            </svg>
            <span>{entry}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function LabPillars({ copy }: { copy: Dictionary["lab"]["pillars"] }) {
  return (
    <LabSection eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro}>
      <div className="grid gap-6 md:grid-cols-3">
        {copy.items.map((item, index) => (
          <PillarCard key={item.name} item={item} index={index} />
        ))}
      </div>
    </LabSection>
  );
}
