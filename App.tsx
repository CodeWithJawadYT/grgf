import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Pricing } from "@/components/sections/Pricing";
import { WhyUs } from "@/components/sections/WhyUs";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

function App() {
  return (
    <div id="home" className="min-h-screen bg-void">
      <Navbar />
      <main>
        <HeroSection />
        <About />
        <Services />
        <Work />
        <Pricing />
        <WhyUs />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
