"use client";
import { motion, useReducedMotion, useTransform } from "framer-motion";
// Règle du récit : seuls deux moments bougent avec le scroll (Histoire épinglée, Projets horizontaux)
// plus les bandeaux décoratifs des compétences ; aucune carte n'apparaît en fondu.
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

// Vrai si la requête média correspond (faux côté serveur)
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

// Sections épinglées seulement sur grand écran et si l'utilisateur accepte le mouvement
export function useScrollytelling() {
  const reduce = useReducedMotion();
  const grand = useMediaQuery("(min-width: 1024px)");
  return grand && !reduce;
}

// Allumage : en mode épinglé, l'élément passe d'estompé à net selon la progression du scroll.
// Il reste toujours visible (jamais une colonne vide) ; hors mode épinglé il est simplement affiché.
export function Allumage({ progress, range, epingle, className, children }) {
  const opacity = useTransform(progress, range, [0.5, 1]);
  const scale = useTransform(progress, range, [0.98, 1]);

  if (!epingle) return <div className={className}>{children}</div>;
  return (
    <motion.div style={{ opacity, scale }} className={className}>
      {children}
    </motion.div>
  );
}

// Direction éditoriale : grands titres en sans-serif serré, monospace réservé aux petits repères
export function TitreSection({ label, titre, children, className = "" }) {
  return (
    <div className={className}>
      <p className="font-mono text-sm text-marque">{label}</p>
      <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-balance md:text-5xl">
        {titre}
      </h2>
      {children && (
        <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">{children}</p>
      )}
    </div>
  );
}

// Section visible au centre de l'écran (navbar et repère de chapitres)
export function useSectionActive(ids) {
  const [actif, setActif] = useState(null);
  const cle = ids.join(",");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => e.isIntersecting && setActif(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    cle.split(",").forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [cle]);
  return actif;
}
