"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "@/app/composants/ImageChargement";
import { VAGUE, VAGUE_VIEWBOX } from "@/lib/logoTrace";

const mots = ["Développeur", "Web", "&", "Mobile"];
// Écarts décroissants entre les mots (90, 70, 60 ms) : une vague, pas un métronome
const delaisMots = [0, 0.09, 0.16, 0.22];
const ease = [0.22, 1, 0.36, 1];

function Hero() {
  const reduce = useReducedMotion();

  // L'intro entre une fois au chargement puis reste stable : le récit au scroll
  // commence avec la section Histoire.
  // Chorégraphie : le titre mène (trajet le plus long), le reste l'accompagne avec
  // des trajets plus courts, la pastille décorative apparaît en fondu seul.
  // Chaîne transform (et non le raccourci y) : accélérée même pendant l'hydratation.
  const entree = (delai, distance = 8) => ({
    initial: reduce ? false : { opacity: 0, transform: `translateY(${distance}px)` },
    animate: { opacity: 1, transform: "translateY(0px)" },
    transition: { duration: distance ? 0.5 : 0.4, delay: delai, ease },
  });

  return (
    <section
      id="intro"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div className="space-y-8">
            <motion.p
              {...entree(0, 0)}
              className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground"
            >
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
              Ouvert au freelance et aux postes
            </motion.p>

            <div className="space-y-4">
              <motion.p {...entree(0)} className="text-lg text-pretty text-muted-foreground md:text-xl">
                Salut, je suis <span className="font-semibold text-foreground">Junior Fotio Tchoffo</span>
              </motion.p>
              <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl xl:text-7xl">
                {mots.map((mot, i) => (
                  <span key={mot} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                    <motion.span
                      className={`inline-block ${mot === "&" ? "text-marque-titre" : ""}`}
                      initial={reduce ? false : { transform: "translateY(110%)" }}
                      animate={{ transform: "translateY(0%)" }}
                      transition={{ duration: 0.75, delay: delaisMots[i], ease }}
                    >
                      {mot}
                    </motion.span>
                  </span>
                ))}
              </h1>
              {/* La vraie vague du logo se dévoile de gauche à droite, comme un coup de pinceau,
                  au moment où le titre s'installe */}
              <motion.svg
                aria-hidden="true"
                viewBox={VAGUE_VIEWBOX}
                className="h-8 w-auto sm:h-11"
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 0.65, delay: 0.52, ease: [0.65, 0, 0.35, 1] }}
              >
                <path fill="#E87F2C" d={VAGUE} />
              </motion.svg>
              <motion.p {...entree(0.28)} className="max-w-xl text-lg text-pretty text-muted-foreground md:text-xl">
                Je conçois des applications web et mobiles modernes qui ont un sens pour les
                utilisateurs.
              </motion.p>
            </div>

            <motion.div {...entree(0.36, 6)} className="flex flex-wrap items-center gap-3">
              <a
                href="/cv/CV_Junior_Fotio_Tchoffo.pdf"
                download
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
              >
                <Download size={18} aria-hidden="true" />
                Mon CV
              </a>
              <a
                href="#projets"
                className="inline-flex h-12 items-center rounded-lg border border-primary px-6 font-medium text-foreground transition-[background-color,transform] duration-200 hover:bg-primary/10 active:scale-[0.98] dark:text-marque"
              >
                Voir mes projets
              </a>
              <a
                href="https://github.com/PepitoJr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-border px-4 font-medium transition-[background-color,transform] duration-200 hover:bg-muted active:scale-[0.98]"
              >
                <FaGithub size={18} aria-hidden="true" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/junior-fotio-tchoffo-740163243/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-border px-4 font-medium transition-[background-color,transform] duration-200 hover:bg-muted active:scale-[0.98]"
              >
                <FaLinkedin size={18} aria-hidden="true" />
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Sur mobile, le portrait passe en premier (plus petit) : le visage est visible dès l'arrivée */}
          <div className="relative order-first mx-auto w-full max-w-[170px] sm:max-w-xs lg:order-none lg:mr-0 lg:max-w-[calc((100svh-10rem)*2/3)]">
            <motion.div
              initial={reduce ? false : { opacity: 0, transform: "scale(0.97)" }}
              animate={{ opacity: 1, transform: "scale(1)" }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="relative"
            >
              {/* Cadre décalé vers la gauche : le bord droit reste aligné sur la grille */}
              <div aria-hidden="true" className="absolute inset-0 -translate-x-4 translate-y-4 rounded-2xl border border-primary/50" />
              {/* Format d'origine de la photo (2:3), ancré en haut : la tête n'est jamais coupée */}
              <Image
                className="aspect-[2/3] w-full rounded-2xl object-cover object-top"
                wrapperClassName="rounded-2xl"
                src="/imgs/photo-moi/juniorportfolio.jpeg"
                alt="Portrait de Junior Fotio Tchoffo"
                width={480}
                height={720}
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>

      <a
        href="#histoire"
        className="absolute bottom-4 left-1/2 hidden min-h-11 -translate-x-1/2 flex-col items-center justify-center gap-2 px-3 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        Défiler
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}

export default Hero;
