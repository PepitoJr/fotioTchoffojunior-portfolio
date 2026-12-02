"use client";
import { useSectionActive } from "./scrollytelling";

const chapitres = [
  { id: "intro", label: "Intro" },
  { id: "histoire", label: "Histoire" },
  { id: "projets", label: "Projets" },
  { id: "competences", label: "Compétences" },
  { id: "contact", label: "Contact" },
];
const ids = chapitres.map((c) => c.id);

// Indique dans quel chapitre du récit on se trouve
export default function ChapitreRail() {
  const actif = useSectionActive(ids) ?? "intro";

  return (
    <nav aria-label="Chapitres" className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col items-end gap-3">
        {chapitres.map(({ id, label }, i) => {
          const estActif = actif === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={estActif ? "step" : undefined}
                aria-label={`${String(i + 1).padStart(2, "0")} ${label}`}
                className="group flex items-center gap-3 py-1.5 font-mono text-xs"
              >
                {/* Libellé seulement au survol ou au clavier, pour ne jamais couvrir le contenu */}
                <span
                  className={`translate-x-2 rounded bg-background/90 px-1.5 py-0.5 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${
                    estActif ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {label}
                </span>
                <span
                  className={`block h-0.5 w-8 origin-right rounded-full transition-[transform,background-color] duration-300 ${
                    estActif ? "scale-x-100 bg-primary" : "scale-x-50 bg-border group-hover:bg-muted-foreground"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
