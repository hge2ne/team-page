import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhyOrbit } from "@/components/sections/WhyOrbit";
import { Services } from "@/components/sections/Services";
import { Capabilities } from "@/components/sections/Capabilities";
import { Engagement } from "@/components/sections/Engagement";
import { Process } from "@/components/sections/Process";
import { Deliverables } from "@/components/sections/Deliverables";
import { Quality } from "@/components/sections/Quality";
import { Culture } from "@/components/sections/Culture";
import { Timeline } from "@/components/sections/Timeline";
import { Roadmap } from "@/components/sections/Roadmap";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Impact } from "@/components/sections/Impact";
import { Clients } from "@/components/sections/Clients";
import { Recognition } from "@/components/sections/Recognition";
import { Pricing } from "@/components/sections/Pricing";
import { Locations } from "@/components/sections/Locations";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyOrbit />
        <Services />
        <Capabilities />
        <Engagement />
        <Process />
        <Deliverables />
        <Quality />
        <Culture />
        <Timeline />
        <Roadmap />
        <Skills />
        <Work />
        <CaseStudy />
        <Impact />
        <Clients />
        <Recognition />
        <Pricing />
        <Locations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
