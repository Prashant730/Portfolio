import React from "react";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  MapPin, 
  Calendar, 
  Award, 
  BookOpen, 
  Sparkles 
} from "lucide-react";
import { educationData } from "../../data/portfolioData";
import SpotlightCard from "../ui/SpotlightCard";
import HaikeiDivider from "../ui/HaikeiDivider";

export default function EducationSection() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Ambient blob */}
      <div className="ambient-blob-1 top-1/3 -left-24" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education & <span className="text-gradient-watermelon">Qualifications</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Computer Science and Engineering foundations at Lovely Professional University and senior secondary education.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-32 space-y-12">
          {educationData.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Timeline Pin Node */}
              <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-gradient-to-r from-rose-500 to-purple-600 border-2 border-[#06080e] shadow-[0_0_12px_rgba(255,59,105,0.6)]" />

              {/* Left Date Label for Desktop */}
              <div className="hidden sm:block absolute -left-36 top-5 text-right w-28">
                <span className="text-xs font-mono font-bold text-rose-400">
                  {item.period}
                </span>
                <p className="text-[10px] text-slate-400">{item.location}</p>
              </div>

              {/* Content Card */}
              <SpotlightCard
                spotlightColor="rgba(139, 92, 246, 0.16)"
                borderColor="rgba(139, 92, 246, 0.35)"
                className="p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="sm:hidden text-xs font-mono text-rose-400 font-bold">
                      {item.period} • {item.location}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-rose-500/20 to-purple-500/20 border border-rose-500/40 text-rose-300 font-mono text-xs font-bold">
                    {item.score}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                  {item.degree}
                </h3>
                <p className="text-sm font-semibold text-cyan-400 mb-4">
                  {item.institution}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-slate-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

      </div>

      <HaikeiDivider type="wave1" color="#8b5cf6" secondaryColor="#ff3b69" className="mt-16" />
    </section>
  );
}
