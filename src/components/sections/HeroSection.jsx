import React from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Terminal, 
  Sparkles, 
  Zap, 
  Boxes, 
  Server, 
  Layout, 
  ShieldCheck, 
  Download, 
  ExternalLink 
} from "lucide-react";
const Lanyard = React.lazy(() => import("../ui/Lanyard"));
import DecryptedText from "../ui/DecryptedText";
import ShinyText from "../ui/ShinyText";
import MagneticButton from "../ui/MagneticButton";
import { personalInfo } from "../../data/portfolioData";
import { launchConfetti } from "../ui/ConfettiLauncher";

export default function HeroSection({ onOpenResume }) {
  const iconMap = {
    Zap: Zap,
    Layout: Layout,
    Boxes: Boxes,
    Server: Server
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 flex flex-col justify-center overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="ambient-blob-1 -top-20 -left-20" />
      <div className="ambient-blob-2 top-1/3 -right-24" />
      <div className="ambient-blob-3 -bottom-20 left-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Bio, Decrypted Title, Actions */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-rose-500/30 text-xs font-mono text-slate-300 shadow-[0_0_20px_rgba(255,59,105,0.15)] mb-5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span className="text-slate-200">Full-Stack Architect</span>
              <span className="text-rose-400 font-bold">•</span>
              <span className="text-emerald-400">Open to Opportunities</span>
            </div>

            {/* Main Greeting & Name */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-tight">
              Hello, I'm <br />
              <span className="text-gradient-watermelon inline-block mt-1">
                <DecryptedText text={personalInfo.name} speed={30} />
              </span>
            </h1>

            {/* Sub-Headline with Shiny Effect */}
            <div className="mt-3 text-lg sm:text-2xl font-medium text-slate-300">
              <ShinyText text="Full-Stack Web Developer & Cloud/AI Explorer" speed={3.5} />
            </div>

            {/* Description / Summary */}
            <p className="mt-5 text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
              Engineering high-performance web systems with <span className="text-rose-400 font-semibold">React</span>,{" "}
              <span className="text-cyan-400 font-semibold">Node.js</span>, <span className="text-emerald-400 font-semibold">Socket.io real-time WebSockets</span>, and{" "}
              <span className="text-purple-400 font-semibold">AWS Cloud architecture</span>.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#projects"
                className="group px-6 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white text-sm font-semibold shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="#terminal"
                className="px-5 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-sm font-mono flex items-center gap-2 backdrop-blur-md hover:border-cyan-500/50 transition-all shadow-md cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Live CLI Terminal</span>
              </MagneticButton>

              <button
                onClick={() => {
                  launchConfetti();
                  if (onOpenResume) onOpenResume();
                }}
                className="px-4 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 text-sm font-medium flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Resume</span>
              </button>
            </div>

            {/* Quick Micro Badges */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-mono text-slate-500">CORE TECH:</span>
              {["React", "Node.js", "Express", "Socket.io", "MongoDB", "AWS", "Tailwind"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-slate-300 hover:text-white hover:border-rose-500/30 transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Large 3D Lanyard ID Card with Physics & Photo on Both Sides */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[580px] sm:min-h-[660px]"
          >
            {/* React Bits 3D Lanyard Canvas */}
            <div className="relative w-full h-[600px] sm:h-[680px] flex items-center justify-center">
              <React.Suspense fallback={null}>
              <Lanyard
                position={[0, 0, 18]}
                gravity={[0, -35, 0]}
                fov={22}
                frontImage="/id_card_front.svg"
                backImage="/id_card_back.svg"
                imageFit="cover"
                lanyardImage="/lanyard.png"
                lanyardWidth={1.2}
              />
              </React.Suspense>
            </div>
          </motion.div>

        </div>

        {/* Bottom Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {personalInfo.stats.map((stat) => {
            const Icon = iconMap[stat.icon] || Sparkles;
            return (
              <div
                key={stat.label}
                className="p-4 rounded-2xl glass-panel border-white/[0.08] hover:border-white/20 transition-all duration-300 flex items-center gap-3.5 group"
              >
                <div className={`p-3 rounded-xl bg-gradient-to-tr ${stat.color} text-slate-950 font-bold shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5 text-slate-950" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xl font-bold font-mono text-white group-hover:text-rose-400 transition-colors">
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-400">{stat.label}</span>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
