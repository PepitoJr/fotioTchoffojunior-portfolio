"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Loader2, Mail, Phone } from "lucide-react";
import { useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";

const coordonnees = [
  { label: "Téléphone", valeur: "+1 438 875 2764", href: "tel:+14388752764", icone: Phone },
  {
    label: "Courriel",
    valeur: "fotiotchoffojunior@gmail.com",
    href: "mailto:fotiotchoffojunior@gmail.com",
    icone: Mail,
  },
  {
    label: "GitHub",
    valeur: "github.com/PepitoJr",
    href: "https://github.com/PepitoJr",
    icone: FaGithub,
    externe: true,
  },
];

const champ =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-base placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40";

export default function ContactPage() {
  const [statut, setStatut] = useState("repos");
  const titreRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: titreRef, offset: ["start end", "center 0.45"] });
  const echelle = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.8, 1]);
  const opacite = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.2, 1]);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatut("envoi");
    try {
      const res = await fetch("https://formspree.io/f/xlggwoqp", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatut("succes");
    } catch {
      setStatut("erreur");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden px-4 pt-24 sm:px-6 lg:px-8">
      <div aria-hidden="true" className="fond-grille absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={titreRef}
          style={{ scale: echelle, opacity: opacite }}
          className="origin-left"
        >
          <p className="font-mono text-sm text-primary">05 / Contact</p>
          <h2 className="mt-3 font-mono text-4xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Une idée, un projet, une <span className="text-primary">opportunité</span> ?
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Envoyez-moi un message, je vous réponds rapidement.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <ul className="space-y-4">
            {coordonnees.map(({ label, valeur, href, icone: Icone, externe }, i) => (
              <motion.li
                key={label}
                initial={reduce ? false : { opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <a
                  href={href}
                  {...(externe && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors duration-200 hover:border-primary/60"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icone size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">{label}</span>
                    <span className="block break-all font-medium transition-colors group-hover:text-primary">
                      {valeur}
                    </span>
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>

          <motion.form
            onSubmit={handleSubmit}
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 md:p-8"
          >
            <h3 className="font-mono text-xl font-semibold">Envoyez-moi un message</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Nom
                </label>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="Votre nom" required className={champ} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Courriel
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="votre.email@exemple.com"
                  required
                  className={champ}
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Votre message..."
                rows={6}
                required
                className={`${champ} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={statut === "envoi"}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-opacity duration-200 hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
            >
              {statut === "envoi" && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
              {statut === "envoi" ? "Envoi en cours..." : "Envoyer le message"}
            </button>

            <p role="status" aria-live="polite" className="min-h-6 text-sm">
              {statut === "succes" && <span className="text-primary">Message envoyé avec succès. Merci !</span>}
              {statut === "erreur" && (
                <span className="text-destructive">
                  Impossible d&apos;envoyer le message pour le moment. Réessayez ou écrivez-moi par courriel.
                </span>
              )}
            </p>
          </motion.form>
        </div>

        <footer className="mt-24 flex flex-col gap-2 border-t border-border py-8 font-mono text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Junior Fotio Tchoffo</p>
          <p>Fait avec Next.js et Framer Motion</p>
        </footer>
      </div>
    </section>
  );
}
