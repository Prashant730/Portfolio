import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import CanvasBackground from "./components/3d/CanvasBackground";
import CardNav from "./CardNav";
import logo from "./assets/logo.svg";
import { personalInfo } from "./data/portfolioData";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import TerminalSection from "./components/sections/TerminalSection";
import SkillsSection from "./components/sections/SkillsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import CertificationsSection from "./components/sections/CertificationsSection";
import EducationSection from "./components/sections/EducationSection";
import ContactSection from "./components/sections/ContactSection";
const ResumeModal = React.lazy(() => import("./components/sections/ResumeModal"));

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navItems = [
    {
      label: "About",
      bgColor: "#0f172a",
      textColor: "#f8fafc",
      links: [
        { label: "About Me", href: "#hero", ariaLabel: "About Prashant Kumar" },
        { label: "Experience", href: "#experience", ariaLabel: "Work Experience" },
        { label: "Education", href: "#education", ariaLabel: "Education" },
        { label: "Certifications", href: "#certifications", ariaLabel: "Certifications" }
      ]
    },
    {
      label: "Work",
      bgColor: "#1e1b4b",
      textColor: "#f8fafc",
      links: [
        { label: "Featured Projects", href: "#projects", ariaLabel: "Featured Projects" },
        { label: "Skills Bento", href: "#skills", ariaLabel: "Technical Skills" },
        { label: "Interactive Terminal", href: "#terminal", ariaLabel: "Interactive Terminal" }
      ]
    },
    {
      label: "Connect",
      bgColor: "#042f2e",
      textColor: "#f8fafc",
      links: [
        { label: "Contact Form", href: "#contact", ariaLabel: "Contact Prashant" },
        { label: "GitHub Profile", href: personalInfo.socials.github, ariaLabel: "GitHub Profile", target: "_blank" },
        { label: "LinkedIn Profile", href: personalInfo.socials.linkedin, ariaLabel: "LinkedIn Profile", target: "_blank" }
      ]
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#06080e] text-slate-100 selection:bg-rose-500 selection:text-white font-sans">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-rose-500 via-purple-500 to-cyan-400 origin-left z-[100] shadow-[0_0_10px_rgba(255,59,105,0.7)]"
        style={{ scaleX }}
      />

      {/* Ambient Canvas Background */}
      <CanvasBackground />

      {/* React Bits CardNav Navigation */}
      <CardNav
        logo={logo}
        logoAlt="Prashant Kumar Logo"
        items={navItems}
        baseColor="rgba(12, 16, 28, 0.85)"
        menuColor="#ffffff"
        buttonBgColor="linear-gradient(135deg, #f43f5e, #a855f7)"
        buttonTextColor="#ffffff"
        ctaText="Resume"
        onCtaClick={() => setIsResumeOpen(true)}
        ease="power3.out"
      />

      {/* Main Content Layout */}
      <main className="relative z-10">
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
        <TerminalSection onOpenResume={() => setIsResumeOpen(true)} />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificationsSection />
        <EducationSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Modal */}
      {isResumeOpen && (
        <React.Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        </React.Suspense>
      )}
    </div>
  );
}
