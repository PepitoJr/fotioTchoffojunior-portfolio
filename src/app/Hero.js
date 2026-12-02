"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { useRef } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "@/app/composants/ImageChargement";

const mots = ["Développeur", "Web", "&", "Mobile"];
const ease = [0.22, 1, 0.36, 1];

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // En quittant l'intro, le texte remonte et s'efface, la photo recule
  const texteY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const texteOpacite = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const photoEchelle = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.86]);
  const photoRotation = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -4]);
  const haloY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "60%"]);

  const entree = (delai) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: delai, ease },
  });

  return (
    <section
      id="intro"
      ref={ref}
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <div aria-hidden="true" className="fond-grille absolute inset-0 -z-10" />
      <motion.div
        aria-hidden="true"
        style={{ y: haloY }}
        className="absolute -top-32 right-[-10%] -z-10 h-[32rem] w-[32rem] rounded-full bg-primary/20 blur-3xl"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
          <motion.div style={{ y: texteY, opacity: texteOpacite }} className="space-y-8">
            <motion.p
              {...entree(0)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-sm text-muted-foreground backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Ouvert au freelance et aux postes
            </motion.p>

            <div className="space-y-4">
              <motion.p {...entree(0.05)} className="font-mono text-base text-primary md:text-lg">
                {"// Salut, je suis Junior Fotio Tchoffo"}
              </motion.p>
              <h1 className="font-mono text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
                {mots.map((mot, i) => (
                  <span key={mot} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                    <motion.span
                      className={`inline-block ${mot === "&" ? "text-primary" : ""}`}
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.08, ease }}
                    >
                      {mot}
                    </motion.span>
                  </span>
                ))}
              </h1>
              {/* La vague du logo se trace comme une signature */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 32"
                fill="none"
                className="h-6 w-48 text-primary sm:h-8 sm:w-64"
              >
                {[
                  { d: "M3 24 C 60 13, 140 4, 237 6", largeur: 6, delai: 0.55 },
                  { d: "M34 29 C 100 21, 170 15, 235 13", largeur: 2, delai: 0.75 },
                ].map(({ d, largeur, delai }) => (
                  <motion.path
                    key={d}
                    d={d}
                    stroke="currentColor"
                    strokeWidth={largeur}
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, delay: delai, ease: [0.65, 0, 0.35, 1] }}
                  />
                ))}
              </svg>
              <motion.p {...entree(0.5)} className="max-w-xl text-lg text-muted-foreground md:text-xl">
                Je conçois des applications web et mobiles modernes qui ont un sens pour les
                utilisateurs.
              </motion.p>
            </div>

            <motion.div {...entree(0.65)} className="flex flex-wrap items-center gap-3">
              <a
                href="/cv/CV_Junior_Fotio_Tchoffo.pdf"
                download
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Download size={18} aria-hidden="true" />
                Mon CV
              </a>
              <a
                href="#projets"
                className="inline-flex h-12 items-center rounded-lg border border-primary/60 px-6 font-medium text-primary transition-colors duration-200 hover:bg-primary/10"
              >
                Voir mes projets
              </a>
              <a
                href="https://github.com/PepitoJr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-border px-4 font-medium transition-colors duration-200 hover:bg-muted"
              >
                <FaGithub size={18} aria-hidden="true" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/junior-fotio-tchoffo-740163243/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-border px-4 font-medium transition-colors duration-200 hover:bg-muted"
              >
                <FaLinkedin size={18} aria-hidden="true" />
                LinkedIn
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: photoY, scale: photoEchelle, rotate: photoRotation }}
            className="relative mx-auto w-full max-w-sm lg:max-w-none"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease }}
              className="relative"
            >
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-primary/50" />
              <Image
                className="aspect-[4/5] w-full rounded-2xl object-cover"
                wrapperClassName="rounded-2xl"
                src="/imgs/photo-moi/juniorportfolio.jpeg"
                alt="Portrait de Junior Fotio Tchoffo"
                width={480}
                height={600}
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#histoire"
        style={{ opacity: texteOpacite }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs text-muted-foreground md:flex"
      >
        Défiler
        <ArrowDown size={16} aria-hidden="true" className="motion-safe:animate-bounce" />
      </motion.a>
    </section>
  );
}

export default Hero;
