"use client";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Logo from "@/app/composants/Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useSectionActive } from "./scrollytelling";

const navLinks = [
  { href: "/#histoire", label: "Histoire" },
  { href: "/#projets", label: "Projets" },
  { href: "/#competences", label: "Compétences" },
  { href: "/#contact", label: "Contact" },
];
// L'intro est observée aussi : en remontant tout en haut, plus aucun lien n'est surligné
const sectionIds = ["intro", ...navLinks.map((l) => l.href.split("#")[1])];

function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  // Vrai seulement côté client : le thème n'est connu qu'après le montage
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Section en cours, seulement sur la page d'accueil (les pages projets n'ont pas ces sections)
  const pathname = usePathname();
  const actif = useSectionActive(pathname === "/" ? sectionIds : []);

  // La barre d'état du téléphone suit le thème choisi (fond de la navbar)
  useEffect(() => {
    if (!resolvedTheme) return;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolvedTheme === "dark" ? "#0f172a" : "#f8fafc");
  }, [resolvedTheme]);
  const { scrollYProgress } = useScroll();
  const progression = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" aria-label="Accueil, Pepito Junior" className="flex items-center rounded-md py-2">
            <Logo className="h-9 w-auto" />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const estActif = actif === link.href.split("#")[1];
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={estActif ? "location" : undefined}
                  className={`inline-flex h-11 items-center font-mono text-sm transition-colors hover:text-marque ${
                    estActif ? "text-marque" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {mounted && (
              <button
                aria-label={resolvedTheme === "dark" ? "Passer au thème clair" : "Passer au thème sombre"}
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border transition-colors hover:bg-muted"
              >
                {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}
            <button
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border transition-colors hover:bg-muted md:hidden"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Navigation mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.2 }}
              className="border-t border-border py-4 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-4 py-3 font-mono text-base transition-colors hover:bg-muted hover:text-marque"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Progression de lecture */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progression }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary"
      />
    </header>
  );
}

export default Navbar;
