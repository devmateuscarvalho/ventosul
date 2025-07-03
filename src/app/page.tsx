import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import ImpactSection from "@/components/ImpactSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import { Separator } from "../components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-100 flex flex-col items-center">
      <HeroSection />
      <ImpactSection />
      <Separator className="my-8 w-2/3 mx-auto" />
      <AboutSection />
      <Separator className="my-8 w-2/3 mx-auto" />
      <ServicesSection />
      <Separator className="my-8 w-2/3 mx-auto" />
      <TeamSection />
      <Separator className="my-8 w-2/3 mx-auto" />
      <ContactSection />
    </div>
  );
}
