import Image from "next/image";
import SavvySection from "./components/SavvySection";
import TeamSection from "./components/TeamsSection";
import MethodologySection from "./components/MethdologySection";
import ContactSection from "./components/ContactSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import Header from "./components/Header";


export default function Home() {
  return(<div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main>
        <SavvySection />
        <TeamSection />
        <MethodologySection />
        <CTASection />
        <ContactSection />
      </main>
      
      <Footer />
    </div>);
}
