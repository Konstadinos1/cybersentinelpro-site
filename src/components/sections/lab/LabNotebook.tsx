import type { Dictionary } from "@/i18n/dictionaries/fr";
import { LabSection } from "./LabSection";

type NotebookCopy = Dictionary["lab"]["notebook"];

/** One experiment: what it does, then the lesson, set apart by a rule on the left. */
function NotebookEntry({ entry, copy }: { entry: NotebookCopy["entries"][number]; copy: NotebookCopy }) {
  return (
    <article className="panel rounded-lg p-6 sm:p-8">
      <p className="hud-text text-ice">{entry.tag}</p>
      <h3 className="mt-2 text-2xl font-semibold">{entry.title}</h3>
      <p className="mt-4 text-sm font-semibold">{copy.whatLabel}</p>
      <p className="mt-1 text-mist">{entry.what}</p>
      <p className="mt-5 text-sm font-semibold">{copy.learnedLabel}</p>
      <p className="mt-1 border-l-2 border-ice/60 pl-3">{entry.learned}</p>
    </article>
  );
}

export function LabNotebook({ copy }: { copy: NotebookCopy }) {
  return (
    <LabSection id="notebook" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro}>
      <div className="grid gap-6 lg:grid-cols-3">
        {copy.entries.map((entry) => (
          <NotebookEntry key={entry.title} entry={entry} copy={copy} />
        ))}
      </div>
    </LabSection>
  );
}
