"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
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
  const reduce = useReducedMotion();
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
      const d = Math.max(0, piste.scrollWidth - window.innerWidth);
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

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActif(Math.min(projects.length - 1, Math.round(p * (projects.length - 1))));
  });

  return (
    <section
      id="projets"
      ref={sectionRef}
      className={`relative bg-muted/30 ${epingle ? "" : "px-4 py-24 sm:px-6"}`}
      style={epingle ? { height: `calc(${distance}px + 100vh)` } : undefined}
    >
      {epingle ? (
        <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden pt-16">
          <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-8 px-8">
            <TitreSection numero="03" label="Projets" titre="Mes projets récents">
              {introduction}
            </TitreSection>
            <div className="w-48 shrink-0 pb-2" aria-hidden="true">
              <p className="text-right font-mono text-sm">
                <span className="text-primary">{String(actif + 1).padStart(2, "0")}</span>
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
            className="flex w-max gap-8 px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          >
            {projects.map((project, i) => (
              <li key={project.id} className="w-[clamp(320px,34vw,480px)] shrink-0">
                <Projet index={i} {...project} />
              </li>
            ))}
          </motion.ul>
        </div>
      ) : (
      <div className="mx-auto max-w-7xl">
        <TitreSection numero="03" label="Projets" titre="Mes projets récents" className="mb-12">
          {introduction}
        </TitreSection>
        <ul className="grid gap-8 sm:grid-cols-2">
          {projects.map((project, i) => (
            <motion.li
              key={project.id}
              initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Projet index={i} {...project} />
            </motion.li>
          ))}
        </ul>
      </div>
      )}
    </section>
  );
}

export default MesProjets;
