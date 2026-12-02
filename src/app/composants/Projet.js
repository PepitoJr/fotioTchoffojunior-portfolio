"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "@/app/composants/ImageChargement";

function Projet({ index, nom, description, image, imageContain, tags = [], slug }) {
  return (
    <Link
      href={`/projets/${slug}`}
      className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/60 group-active:translate-y-0">
        <div className={`relative aspect-video overflow-hidden ${imageContain ? "bg-black" : "bg-muted"}`}>
          <Image
            src={image}
            width={700}
            height={394}
            wrapperClassName="h-full w-full"
            alt={`Aperçu du projet ${nom}`}
            className={`${imageContain ? "object-contain" : "object-cover"} h-full w-full group-hover:scale-[1.03]`}
          />
          <span className="absolute left-4 top-4 z-20 rounded-md bg-background/90 px-2 py-1 font-mono text-xs">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <h3 className="text-xl font-semibold tracking-[-0.015em] text-balance transition-colors group-hover:text-marque">
            {nom}
          </h3>
          <p className="line-clamp-3 text-muted-foreground">{description}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
          <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-marque">
            Voir le projet
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </article>
    </Link>
  );
}

export default Projet;
