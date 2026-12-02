"use client";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "@/app/composants/ImageChargement";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const navLinks = [
  { href: "/#histoire", label: "Histoire" },
  { href: "/#projets", label: "Projets" },
  { href: "/#competences", label: "Compétences" },
  { href: "/#contact", label: "Contact" },
];

function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  // Vrai seulement côté client : le thème n'est connu qu'après le montage
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progression = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            {/* Logo marine en thème clair, variante claire en thème sombre */}
            <Image
              src="/imgs/photo-moi/monLogo.png"
              alt="Logo Pepito Junior"
              width={44}
              height={44}
              wrapperClassName="shrink-0 rounded-lg dark:hidden"
              className="object-contain"
            />
            <Image
              src="/imgs/photo-moi/monLogoClair.png"
              alt="Logo Pepito Junior"
              width={44}
              height={44}
              wrapperClassName="hidden shrink-0 rounded-lg dark:block"
              className="object-contain"
            />
            <span className="font-mono text-lg font-semibold">Portfolio</span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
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
                    className="rounded-lg px-4 py-3 font-mono text-base transition-colors hover:bg-muted hover:text-primary"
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
