import { Backdrop } from "@/components/Backdrop";
import { CommandMenu } from "@/components/CommandMenu";
import { GithubActivity } from "@/components/GithubActivity";
import { Hud } from "@/components/Hud";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";
import { About } from "@/sections/About";
import { Antara } from "@/sections/Antara";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { Medflow } from "@/sections/Medflow";
import { Services } from "@/sections/Services";
import { SideTabs } from "@/sections/SideTabs";
import { Work } from "@/sections/Work";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        {site.ui.skip}
      </a>
      <Backdrop />
      <div className="reg" aria-hidden="true" />
      <Hud />
      <Nav />
      <SideTabs />
      <GithubActivity />
      <main id="main" tabIndex={-1}>
        <Work />
        <Services />
        <Antara />
        <Medflow />
        <About />
        <Contact />
      </main>
      <Footer />
      <CommandMenu />
      <Reveal />
    </>
  );
}
