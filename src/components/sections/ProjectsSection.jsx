import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FolderGit2, 
  ExternalLink, 
  Sparkles, 
  Radio, 
  Bot, 
  ShieldCheck, 
  Database, 
  Layers, 
  Cpu, 
  ArrowUpRight, 
  X, 
  CheckCircle2, 
  Clock 
} from "lucide-react";
import { GithubIcon } from "../ui/Icons";
import { projectsData } from "../../data/portfolioData";
import TiltedCard from "../ui/TiltedCard";
import SpotlightCard from "../ui/SpotlightCard";
import HaikeiDivider from "../ui/HaikeiDivider";
import { launchConfetti } from "../ui/ConfettiLauncher";

export default function ProjectsSection() {
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  const handleLaunchProject = (url) => {
    launchConfetti();
    window.open(url, "_blank", "noreferrer");
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-blob-2 -top-10 right-10" />
      <div className="ambient-blob-1 bottom-10 left-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Production <span className="text-gradient-watermelon">Projects & Web Apps</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Real-time WebSocket platforms, AI-powered career systems, and robust database architectures.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project, index) => {
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <TiltedCard maxTilt={8} className="h-full">
                  <div
                    className={`h-full rounded-2xl bg-[#090d18]/90 border ${
                      project.gradientBorder
                    } p-6 sm:p-8 backdrop-blur-xl shadow-2xl flex flex-col justify-between relative overflow-hidden group transition-all duration-300`}
                    style={{
                      boxShadow: `0 20px 40px -15px ${project.glowColor}`
                    }}
                  >
                    {/* Top Decorative Header */}
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/[0.08]">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold font-mono bg-gradient-to-r ${project.accentColor} text-slate-950`}
                          >
                            {project.tag}
                          </span>
                          <span className="text-xs font-mono text-slate-400">
                            {project.date}
                          </span>
                        </div>

                        {/* Top Action Icons */}
                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white transition-colors"
                            aria-label="GitHub Repository"
                          >
                            <GithubIcon className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleLaunchProject(project.liveUrl)}
                            className="p-2 rounded-full bg-white/[0.05] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                            aria-label="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-rose-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-300 mt-1 mb-4">
                        {project.subtitle}
                      </p>

                      {/* Summary */}
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                        {project.summary}
                      </p>

                      {/* Key Engineering Bullet Points */}
                      <div className="space-y-2.5 mb-6">
                        {project.points.slice(0, 3).map((pt, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 flex-shrink-0" />
                            <span className="leading-snug">{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer Tech Stack & Buttons */}
                    <div>
                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleLaunchProject(project.liveUrl)}
                          className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-95 shadow-md shadow-rose-500/20 active:scale-98 transition-all"
                        >
                          <span>Launch Live App</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setActiveProjectModal(project)}
                          className="py-2.5 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 text-xs sm:text-sm font-medium transition-colors"
                        >
                          Architecture
                        </button>
                      </div>
                    </div>

                  </div>
                </TiltedCard>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Architecture Deep Dive Modal */}
      <AnimatePresence>
        {activeProjectModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setActiveProjectModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full bg-[#0c101c] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProjectModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-mono text-rose-400 mb-2">
                <Layers className="w-4 h-4" />
                <span>SYSTEM ARCHITECTURE</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">
                {activeProjectModal.title}
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                {activeProjectModal.subtitle}
              </p>

              {/* Architecture Breakdown Cards */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h4 className="text-xs font-mono text-cyan-400 mb-1 flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" /> FRONTEND LAYER
                  </h4>
                  <p className="text-sm text-slate-200">
                    {activeProjectModal.architecture.frontend}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h4 className="text-xs font-mono text-rose-400 mb-1 flex items-center gap-1.5">
                    <Radio className="w-4 h-4" /> BACKEND & REAL-TIME
                  </h4>
                  <p className="text-sm text-slate-200">
                    {activeProjectModal.architecture.backend}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h4 className="text-xs font-mono text-emerald-400 mb-1 flex items-center gap-1.5">
                    <Database className="w-4 h-4" /> DATABASE SCHEMA & INDEXING
                  </h4>
                  <p className="text-sm text-slate-200">
                    {activeProjectModal.architecture.database}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h4 className="text-xs font-mono text-purple-400 mb-2">
                    KEY ENGINEERING INNOVATIONS
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProjectModal.architecture.features.map((feat) => (
                      <span
                        key={feat}
                        className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono"
                      >
                        ✔ {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-3">
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Close
                </button>
                <button
                  onClick={() => handleLaunchProject(activeProjectModal.liveUrl)}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <span>Open Live Application</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <HaikeiDivider type="wave1" color="#ff3b69" secondaryColor="#8b5cf6" className="mt-16" />
    </section>
  );
}
