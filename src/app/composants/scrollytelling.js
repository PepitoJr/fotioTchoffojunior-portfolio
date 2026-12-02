"use client";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useCallback, useSyncExternalStore } from "react";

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

// Apparition : liée à la progression du scroll en mode épinglé, sinon à l'entrée dans l'écran
export function Apparition({ progress, range, epingle, delai = 0, className, children }) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, [0, 1]);
  const y = useTransform(progress, range, [32, 0]);

  if (epingle) {
    return (
      <motion.div style={{ opacity, y }} className={className}>
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: delai, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TitreSection({ numero, label, titre, children, className = "" }) {
  return (
    <div className={className}>
      <p className="font-mono text-sm text-primary">
        {numero} / {label}
      </p>
      <h2 className="mt-3 font-mono text-3xl md:text-5xl font-semibold tracking-tight text-balance">
        {titre}
      </h2>
      {children && (
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</p>
      )}
    </div>
  );
}
