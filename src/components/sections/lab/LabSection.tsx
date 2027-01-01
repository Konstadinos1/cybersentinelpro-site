import type { ReactNode } from "react";

interface LabSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  /** Optional lead paragraph under the title. */
  intro?: string;
  children: ReactNode;
}

/** Heading block shared by the lab sections: mono eyebrow, display title, muted intro. */
export function LabSection({ id, eyebrow, title, intro, children }: LabSectionProps) {
  return (
    <section id={id} className="border-t border-line bg-night py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="hud-text text-ice">{eyebrow}</p>
          <h2 className="mt-3 text-[length:var(--text-section)] leading-[var(--text-section--line-height)] font-semibold">
            {title}
          </h2>
          {intro ? <p className="mt-4 text-mist">{intro}</p> : null}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
