import React from "react";
import { motion } from "framer-motion";
import { 
  Award, 
  Cpu, 
  Database, 
  Cloud, 
  Code, 
  Flame, 
  CloudRain, 
  GraduationCap, 
  CheckCircle2, 
  ShieldCheck 
} from "lucide-react";
import { certificationsData, extracurricularData } from "../../data/portfolioData";
import SpotlightCard from "../ui/SpotlightCard";
import HaikeiDivider from "../ui/HaikeiDivider";

const certIconMap = {
  Cpu: Cpu,
  Database: Database,
  Cloud: Cloud,
  Code: Code
};

const extraIconMap = {
  CloudRain: CloudRain,
  Flame: Flame,
  GraduationCap: GraduationCap
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="ambient-blob-3 top-10 left-10" />
      <div className="ambient-blob-2 bottom-10 right-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials & Hackathons</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Certifications & <span className="text-gradient-cyan">Achievements</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Validated technical expertise from Oracle, NPTEL Swayam, freeCodeCamp, AWS, and competitive hackathons.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Industry Certifications</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificationsData.map((cert, index) => {
              const Icon = certIconMap[cert.icon] || Award;
              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(0, 240, 255, 0.16)"
                    borderColor="rgba(0, 240, 255, 0.35)"
                    className="p-6 h-full"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-2xl bg-gradient-to-tr ${cert.color} text-slate-950 flex-shrink-0 shadow-lg`}
                      >
                        <Icon className="w-6 h-6 text-slate-950 font-bold" />
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold text-rose-400 font-mono">
                            {cert.issuer}
                          </span>
                          <span className="text-xs font-mono text-slate-400 bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/[0.08]">
                            {cert.date}
                          </span>
                        </div>

                        <h4 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                          {cert.title}
                        </h4>

                        {/* Skills Chips */}
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {cert.skills.map((s) => (
                            <span
                              key={s}
                              className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-slate-300"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Extracurriculars & Hackathons Grid */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Flame className="w-5 h-5 text-rose-400" />
            <span>Extracurriculars & Training</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {extracurricularData.map((item, index) => {
              const Icon = extraIconMap[item.icon] || Flame;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(255, 59, 105, 0.15)"
                    borderColor="rgba(255, 59, 105, 0.3)"
                    className="p-6 h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`p-2.5 rounded-xl bg-gradient-to-tr ${item.color} text-slate-950 shadow-md`}
                        >
                          <Icon className="w-5 h-5 text-slate-950 font-bold" />
                        </div>
                        <span className="text-xs font-mono text-slate-400 bg-white/[0.04] px-2 py-0.5 rounded-md">
                          {item.date}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-white mb-1 leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs font-mono text-cyan-400 mb-3">
                        {item.organizer}
                      </p>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

      <HaikeiDivider type="curve" color="#00f0ff" secondaryColor="#8b5cf6" className="mt-16" />
    </section>
  );
}
