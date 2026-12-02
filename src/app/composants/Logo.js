import { LOGO_JUNIOR, LOGO_PEPITO, LOGO_VAGUE, LOGO_VIEWBOX } from "@/lib/logoTrace";

// Logo vectoriel : « Pepito » en bleu marine (clair) ou blanc cassé (sombre), le reste en orange
export default function Logo({ className = "" }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role="img"
      aria-label="Pepito Junior"
      className={`text-[#0F1634] dark:text-foreground ${className}`}
    >
      <path fill="currentColor" d={LOGO_PEPITO} />
      <path fill="#E87F2C" d={`${LOGO_JUNIOR}${LOGO_VAGUE}`} />
    </svg>
  );
}
