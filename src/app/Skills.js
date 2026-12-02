"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Code2 } from "lucide-react";
import { useRef } from "react";
import { TitreSection } from "./composants/scrollytelling";
import {
  FaDatabase,
  FaJava,
  FaNodeJs,
  FaPython,
  FaReact,
  FaSymfony,
  FaWindows,
} from "react-icons/fa";
import {
  SiAndroid,
  SiCss3,
  SiDotnet,
  SiExpress,
  SiFedora,
  SiFigma,
  SiGit,
  SiGithub,
  SiGitlab,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiOracle,
  SiPhpstorm,
  SiPostman,
  SiSqlite,
  SiTailwindcss,
  SiUbuntu,
} from "react-icons/si";

const categories = [
  {
    title: "Langages de programmation",
    items: [
      {
        name: "JavaScript",
        icon: <SiJavascript className="text-yellow-400" />,
      },
      { name: "Java", icon: <FaJava className="text-red-600" /> },
      { name: "Python", icon: <FaPython className="text-yellow-500" /> },
    ],
  },
  {
    title: "Développement (langages & frameworks)",
    items: [
      { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
      { name: "CSS3", icon: <SiCss3 className="text-blue-500" /> },
      { name: "React", icon: <FaReact className="text-sky-500" /> },
      { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "Symfony", icon: <FaSymfony className="text-blue-600" /> },
      { name: ".NET", icon: <SiDotnet className="text-indigo-600" /> },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-sky-400" />,
      },
      { name: "Android", icon: <SiAndroid className="text-green-600" /> },
    ],
  },

  {
    title: "Bases de données",
    items: [
      { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
      { name: "SQLite", icon: <SiSqlite className="text-blue-400" /> },
      { name: "SQL Server", icon: <FaDatabase className="text-red-500" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
      { name: "Oracle", icon: <SiOracle className="text-red-600" /> },
    ],
  },
  {
    title: "Contrôle de version",
    items: [
      { name: "Git", icon: <SiGit className="text-orange-500" /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "GitLab", icon: <SiGitlab className="text-orange-600" /> },
    ],
  },
  {
    title: "Outils",
    items: [
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "VS Code", icon: <Code2 className="text-sky-500" /> },
      {
        name: "Visual Studio",
        icon: <FaWindows className="text-purple-600" />,
      },
      { name: "PhpStorm", icon: <SiPhpstorm className="text-pink-500" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-600" /> },
    ],
  },
  {
    title: "Systèmes d’exploitation",
    items: [
      {
        name: "Windows (XP, 7, 8, 10, 11)",
        icon: <FaWindows className="text-blue-500" />,
      },
      { name: "Ubuntu", icon: <SiUbuntu className="text-orange-500" /> },
      { name: "Fedora", icon: <SiFedora className="text-blue-500" /> },
    ],
  },
];
const tous = categories.flatMap((c) => c.items);
const rangees = [tous.slice(0, Math.ceil(tous.length / 2)), tous.slice(Math.ceil(tous.length / 2))];

function Pastille({ item }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-3 rounded-full border border-border bg-card px-5 py-3">
      <span className="text-2xl">{item.icon}</span>
      <span className="font-mono text-sm md:text-base">{item.name}</span>
    </span>
  );
}

// Bandeau décoratif qui glisse avec le scroll (le contenu réel est dans la grille)
function Bandeau({ items, x }) {
  return (
    <div className="bandeau-masque overflow-hidden">
      <motion.div style={{ x }} className="flex w-max gap-4">
        {[...items, ...items].map((item, i) => (
          <Pastille key={i} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-35%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], reduce ? ["-20%", "-20%"] : ["-35%", "0%"]);

  return (
    <section id="competences" ref={ref} className="overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TitreSection numero="04" label="Compétences" titre="Ma boîte à outils">
          Les langages, frameworks et outils que j&apos;utilise pour passer d&apos;une idée à une
          application livrée.
        </TitreSection>
      </div>

      <div aria-hidden="true" className="my-14 space-y-4">
        <Bandeau items={rangees[0]} x={x1} />
        <Bandeau items={rangees[1]} x={x2} />
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <h3 className="mb-4 font-mono font-semibold">{cat.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <li
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2"
                >
                  <span className="text-lg" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="text-sm">{item.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
