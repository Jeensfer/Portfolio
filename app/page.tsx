import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import ProjectLab from "@/components/ProjectLab"
import LiveDemoSection from "@/components/LiveDemoSection"
import SkillVisualizer from "@/components/SkillVisualizer"
import AboutSection from "@/components/AboutSection"
import ContactSection from "@/components/ContactSection"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-cyber-bg">
      <Navbar />
      <HeroSection />
      <ProjectLab />
      <LiveDemoSection />
      <SkillVisualizer />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
