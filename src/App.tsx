import { useLenis } from "@/hooks/useLenis";
import { Header } from "@/sections/Header";
import { HeroPoster } from "@/sections/HeroPoster";
import { ManifestSection } from "@/sections/ManifestSection";
import { ProjectCardsSection } from "@/sections/ProjectCardsSection";
import { OperatingPrinciples } from "@/sections/OperatingPrinciples";
import { FinalCTA } from "@/sections/FinalCTA";
import { Footer } from "@/sections/Footer";

function App() {
  useLenis();

  return (
    <div className="relative bg-dyai-bg min-h-[100dvh]">
      <Header />
      <main>
        <HeroPoster />
        <ManifestSection />
        <ProjectCardsSection />
        <OperatingPrinciples />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
