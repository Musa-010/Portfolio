import AutomationFactory from "@/components/AutomationFactory";
import VideoIntro from "@/components/VideoIntro";
import HorizonHeroSection from "@/components/ui/horizon-hero-section";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollProgress from "@/components/ScrollProgress";
import {
  About,
  TechMarquee,
  Services,
  Projects,
  Skills,
  Journey,
  Contact,
  Footer,
} from "@/components/Sections";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main id="top" className={styles.main}>
      <ScrollProgress />
      <Navbar />
      <VideoIntro />
      <HorizonHeroSection />
      <TechMarquee />
      <About />
      <Services />
      <AutomationFactory />
      <Projects />
      <Skills />
      <Journey />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
