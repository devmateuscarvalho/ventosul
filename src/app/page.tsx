import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Avatar } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import ContactSection from "@/components/ContactSection";
import ImpactSection from "@/components/ImpactSection";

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
