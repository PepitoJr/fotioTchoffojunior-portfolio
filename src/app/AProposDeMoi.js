"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Monitor, Server, Smartphone } from "lucide-react";
import { useRef } from "react";
import { Apparition, TitreSection, useScrollytelling } from "./composants/scrollytelling";

const texte =
  "Je suis un développeur, spécialisé dans le développement d'applications web et mobile. À travers mes projets, je mets en pratique mes compétences techniques tout en développant une approche rigoureuse et professionnelle. Ce portfolio me permet de partager mon travail et de démontrer ma motivation à évoluer dans le domaine du numérique.";

const piliers = [
  { titre: "Front-end", techno: "React, Next.js, Tailwind", icone: Monitor },
  { titre: "Back-end", techno: "Node.js/Express, Symfony, .NET", icone: Server },
  { titre: "Mobile", techno: "Kotlin et React Native", icone: Smartphone },
];

function Mot({ children, progress, range }) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, reduce ? [1, 1] : [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

function AProposDeMoi() {
  const epingle = useScrollytelling();
  const sectionRef = useRef(null);
  const texteRef = useRef(null);

  // Épinglé : la section défile sous un écran fixe. Sinon : le paragraphe traverse l'écran.
  const { scrollYProgress: progressSection } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: progressTexte } = useScroll({
    target: texteRef,
    offset: ["start 0.85", "end 0.5"],
  });

  const progressMots = useTransform(
    epingle ? progressSection : progressTexte,
    epingle ? [0.02, 0.5] : [0, 1],
    [0, 1]
  );
  const mots = texte.split(" ");

  return (
    <section id="histoire" ref={sectionRef} className="relative lg:motion-safe:h-[300vh]">
      <div className="flex items-center py-24 lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-screen lg:motion-safe:py-0">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:px-8">
          <div>
            <TitreSection numero="02" label="Histoire" titre="À propos de moi" />
            <p
              ref={texteRef}
              className="mt-8 text-2xl font-medium leading-snug xl:text-3xl"
            >
              {mots.map((mot, i) => (
                <Mot
                  key={i}
                  progress={progressMots}
                  range={[i / mots.length, (i + 1) / mots.length]}
                >
                  {mot}
                </Mot>
              ))}
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-sm text-muted-foreground">
              Je code principalement avec ces technologies :
            </p>
            {piliers.map(({ titre, techno, icone: Icone }, i) => (
              <Apparition
                key={titre}
                epingle={epingle}
                progress={progressSection}
                range={[0.52 + i * 0.08, 0.6 + i * 0.08]}
                delai={i * 0.1}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icone size={22} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono font-semibold">{titre}</p>
                  <p className="text-muted-foreground">{techno}</p>
                </div>
              </Apparition>
            ))}

            <Apparition
              epingle={epingle}
              progress={progressSection}
              range={[0.82, 0.92]}
              delai={0.3}
              className="rounded-xl border border-primary/40 bg-primary/5 p-6"
            >
              <p className="font-mono text-sm text-primary">Ce que je recherche</p>
              <p className="mt-2 text-lg leading-relaxed">
                Des opportunités freelance ou un poste où je peux contribuer à un produit à
                impact, apprendre avec une équipe, et livrer rapidement avec qualité.
              </p>
            </Apparition>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AProposDeMoi;
