"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects } from "../lib/projects";
import Projet from "./composants/Projet";
import { TitreSection, useScrollytelling } from "./composants/scrollytelling";

const introduction =
  "Découvrez une sélection de mes projets les plus récents et les plus représentatifs de mon travail.";

function MesProjets() {
  const epingle = useScrollytelling();
  const sectionRef = useRef(null);
  const pisteRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const distanceMV = useMotionValue(0);
  const [actif, setActif] = useState(0);

  // Distance horizontale à parcourir = largeur de la piste moins la largeur de l'écran
  useEffect(() => {
    if (!epingle) return;
    const piste = pisteRef.current;
    const mesurer = () => {
      // clientWidth exclut la barre de défilement : la dernière carte finit pile sur le bord droit
      const d = Math.max(0, piste.scrollWidth - document.documentElement.clientWidth);
      distanceMV.set(d);
      setDistance(d);
    };
    const ro = new ResizeObserver(mesurer);
    ro.observe(piste);
    window.addEventListener("resize", mesurer);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", mesurer);
    };
  }, [epingle, distanceMV]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform([scrollYProgress, distanceMV], ([p, d]) => -p * d);

  // Clavier : la piste bouge par transform, le navigateur ne peut pas y amener une carte
  // qui reçoit le focus. On fait défiler la page jusqu'à la position qui la montre.
  const montrerCarte = (i) => {
    const section = sectionRef.current;
    if (!section) return;
    const debut = section.getBoundingClientRect().top + window.scrollY;
    const cible = debut + (i / (projects.length - 1)) * distanceMV.get();
    if (Math.abs(window.scrollY - cible) > 2) window.scrollTo({ top: cible });
  };

  // Rendu React seulement quand le numéro change, pas à chaque image de défilement
  const actifRef = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = Math.min(projects.length - 1, Math.round(p * (projects.length - 1)));
    if (i !== actifRef.current) {
      actifRef.current = i;
      setActif(i);
    }
  });

  return (
    <section
      id="projets"
      ref={sectionRef}
      className={`relative bg-muted/30 ${epingle ? "" : "py-24"}`}
      style={epingle ? { height: `calc(${distance}px + 100svh)` } : undefined}
    >
      {epingle ? (
        <div className="sticky top-0 flex h-svh flex-col justify-center gap-10 overflow-hidden pt-16">
          <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-8 px-8">
            <TitreSection label="Projets" titre="Mes projets récents">
              {introduction}
            </TitreSection>
            <div className="w-48 shrink-0 pb-2" aria-hidden="true">
              <p className="text-right font-mono text-sm">
                <span className="text-marque">{String(actif + 1).padStart(2, "0")}</span>
                <span className="text-muted-foreground"> / {String(projects.length).padStart(2, "0")}</span>
              </p>
              <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-border">
                <motion.div
                  style={{ scaleX: scrollYProgress }}
                  className="h-full origin-left bg-primary"
                />
              </div>
            </div>
          </div>

          <motion.ul
            ref={pisteRef}
            style={{ x }}
            className="flex w-max gap-8 px-[max(2rem,calc((100%-80rem)/2+2rem))]"
          >
            {projects.map((project, i) => (
              <li
                key={project.id}
                className="w-[clamp(320px,34vw,480px)] shrink-0"
                onFocus={() => montrerCarte(i)}
              >
                <Projet index={i} {...project} />
              </li>
            ))}
          </motion.ul>
        </div>
      ) : (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TitreSection label="Projets" titre="Mes projets récents" className="mb-12">
            {introduction}
          </TitreSection>
          <ul className="grid gap-8 sm:grid-cols-2">
            {projects.map((project, i) => (
              <li key={project.id}>
                <Projet index={i} {...project} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default MesProjets;
