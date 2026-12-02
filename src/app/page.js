import AProposDeMoi from "./AProposDeMoi";
import Hero from "./Hero";
import MesProjets from "./MesProjets";
import ContactPage from "./ContactPage";
import Skills from "./Skills";
import ChapitreRail from "./composants/ChapitreRail";

// Le récit : qui je suis, ce que j'ai construit, avec quoi, puis comment me joindre
export default function Home() {
  return (
    <main>
      <ChapitreRail />
      <Hero />
      <AProposDeMoi />
      <MesProjets />
      <Skills />
      <ContactPage />
    </main>
  );
}
