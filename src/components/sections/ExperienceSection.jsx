import React from "react";
import { motion } from "framer-motion";
import { 
  Briefcase, 
  ExternalLink, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  Smartphone, 
  Zap, 
  ShieldCheck, 
  Search 
} from "lucide-react";
import { experienceData } from "../../data/portfolioData";
import LighthouseGauge from "../ui/LighthouseGauge";
import SpotlightCard from "../ui/SpotlightCard";
import HaikeiDivider from "../ui/HaikeiDivider";

export default function ExperienceSection() {
  const exp = experienceData[0];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Ambient Blobs */}
      <div className="ambient-blob-1 top-1/4 -right-20" />
      <div className="ambient-blob-3 bottom-10 -left-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Commercial Experience</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work Experience & <span className="text-gradient-emerald">High-Impact Delivery</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Delivering scalable client solutions with top-tier Lighthouse scores and production reliability.
          </p>
        </div>

        {/* Featured Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SpotlightCard
            spotlightColor="rgba(16, 185, 129, 0.16)"
            borderColor="rgba(16, 185, 129, 0.35)"
            className="p-6 sm:p-10 border-emerald-500/20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Details */}
              <div className="lg:col-span-7 flex flex-col text-left">
                
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08] mb-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                        {exp.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-base text-rose-400 font-semibold mt-1">
                      {exp.company}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-slate-300">
                      {exp.period}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1 font-mono">{exp.location}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Bullet Points */}
                <div className="space-y-3.5 mb-8">
                  {exp.highlights.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 mt-0.5 flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-normal">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-slate-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Side: Interactive Lighthouse Score Dashboard */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-[#080d1a]/90 border border-white/[0.08] flex flex-col items-center justify-center shadow-xl">
                <div className="w-full flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Google Lighthouse Audit</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    PASSED ALL CRITERIA
                  </span>
                </div>

                {/* 4 Score Gauges Grid */}
                <div className="grid grid-cols-2 gap-4 w-full">
                  <LighthouseGauge
                    score={exp.lighthouse.performance}
                    label="Performance"
                    color="#10b981"
                  />
                  <LighthouseGauge
                    score={exp.lighthouse.accessibility}
                    label="Accessibility"
                    color="#00f0ff"
                  />
                  <LighthouseGauge
                    score={exp.lighthouse.bestPractices}
                    label="Best Practices"
                    color="#a855f7"
                  />
                  <LighthouseGauge
                    score={exp.lighthouse.seo}
                    label="SEO"
                    color="#f59e0b"
                  />
                </div>

                <div className="mt-5 w-full p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-left">
                  <div className="text-[11px] text-slate-400 font-mono flex items-center justify-between">
                    <span>Target URL:</span>
                    <span className="text-slate-200 font-bold">Bird Net India Production</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono flex items-center justify-between mt-1">
                    <span>Status:</span>
                    <span className="text-emerald-400 font-semibold">15+ Pages • 10+ UI Blocks</span>
                  </div>
                </div>
              </div>

            </div>
          </SpotlightCard>
        </motion.div>

      </div>

      <HaikeiDivider type="curve" color="#10b981" secondaryColor="#00f0ff" className="mt-16" />
    </section>
  );
}
