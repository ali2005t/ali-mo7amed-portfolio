import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import Locker3DSection from "@/components/Locker3DSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsExperienceSection from "@/components/SkillsExperienceSection";
import ContactSection from "@/components/ContactSection";
import CyberMotionBackground from "@/components/CyberMotionBackground";
import SplashScreen from "@/components/SplashScreen";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#040711] text-slate-100 relative overflow-hidden">
      <SplashScreen />
      <CyberMotionBackground />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <Locker3DSection />
      <ProjectsSection />
      <SkillsExperienceSection />
      <ContactSection />
    </main>
  );
}
