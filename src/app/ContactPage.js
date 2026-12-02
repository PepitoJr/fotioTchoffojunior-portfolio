"use client";
import { Loader2, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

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
  {
    label: "LinkedIn",
    valeur: "in/junior-fotio-tchoffo",
    href: "https://www.linkedin.com/in/junior-fotio-tchoffo-740163243/",
    icone: FaLinkedin,
    externe: true,
  },
];

const champ =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-base placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40";

export default function ContactPage() {
  const [statut, setStatut] = useState("repos");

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
    <section id="contact" className="relative overflow-hidden pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-sm text-marque">Contact</p>
          <h2 className="mt-3 text-5xl font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl">
            Une idée, un projet, une <span className="text-marque-titre">opportunité</span>{" "}?
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">
            Envoyez-moi un message, je vous réponds rapidement.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <ul className="space-y-4">
            {coordonnees.map(({ label, valeur, href, icone: Icone, externe }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(externe && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/60 active:translate-y-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-marque">
                    <Icone size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">{label}</span>
                    <span className="block break-all font-medium transition-colors group-hover:text-marque">
                      {valeur}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 md:p-8"
          >
            <h3 className="text-xl font-semibold tracking-[-0.015em]">Envoyez-moi un message</h3>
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
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
            >
              {statut === "envoi" && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
              {statut === "envoi" ? "Envoi en cours..." : "Envoyer le message"}
            </button>

            <p role="status" aria-live="polite" className="min-h-6 text-sm">
              {statut === "succes" && <span className="text-marque">Message envoyé avec succès. Merci !</span>}
              {statut === "erreur" && (
                <span className="text-destructive">
                  Impossible d&apos;envoyer le message pour le moment. Réessayez ou écrivez-moi par courriel.
                </span>
              )}
            </p>
          </form>
        </div>

        <footer className="mt-24 flex flex-col gap-2 border-t border-border py-8 font-mono text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Junior Fotio Tchoffo</p>
          <a href="#intro" className="inline-flex min-h-11 items-center transition-colors hover:text-foreground sm:min-h-0">
            Retour en haut
          </a>
        </footer>
      </div>
    </section>
  );
}
