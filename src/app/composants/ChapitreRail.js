"use client";
import { useEffect, useState } from "react";

const chapitres = [
  { id: "intro", label: "Intro" },
  { id: "histoire", label: "Histoire" },
  { id: "projets", label: "Projets" },
  { id: "competences", label: "Compétences" },
  { id: "contact", label: "Contact" },
];

// Indique dans quel chapitre du récit on se trouve
export default function ChapitreRail() {
  const [actif, setActif] = useState("intro");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => e.isIntersecting && setActif(e.target.id));
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    chapitres.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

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
                className="group flex items-center gap-3 py-1 font-mono text-xs"
              >
                <span
                  className={`transition-all duration-300 ${
                    estActif
                      ? "translate-x-0 text-foreground opacity-100"
                      : "translate-x-2 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {label}
                </span>
                <span
                  className={`block h-0.5 rounded-full transition-all duration-300 ${
                    estActif ? "w-8 bg-primary" : "w-4 bg-border group-hover:bg-muted-foreground"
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
