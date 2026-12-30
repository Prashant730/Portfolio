import React from "react";
import { motion } from "framer-motion";
import { 
  X, 
  Download, 
  Printer, 
  Mail, 
  Phone, 
  ExternalLink, 
  CheckCircle2, 
  Award, 
  Briefcase, 
  GraduationCap 
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { 
  personalInfo, 
  skillsData, 
  experienceData, 
  projectsData, 
  certificationsData, 
  educationData, 
  extracurricularData 
} from "../../data/portfolioData";
import { launchConfetti } from "../ui/ConfettiLauncher";

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    launchConfetti();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl bg-[#0c101d] border border-white/20 rounded-2xl shadow-2xl overflow-hidden my-6 text-slate-100 flex flex-col max-h-[90vh]"
      >
        {/* Top Control Bar */}
        <div className="px-6 py-4 bg-[#070a12] border-b border-white/10 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500" />
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="ml-2 text-xs font-mono text-slate-300 font-bold">
              Curriculum Vitae — Prashant Kumar
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-purple-600 text-xs font-semibold text-white flex items-center gap-1.5 shadow-sm transition-transform hover:scale-105"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 print:p-0 print:bg-white print:text-black">
          
          {/* Header */}
          <div className="border-b border-white/10 pb-6">
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              {personalInfo.name}
            </h1>
            <p className="text-sm font-semibold text-rose-400 mt-0.5">
              {personalInfo.title}
            </p>

            <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-300">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-rose-400" />
                {personalInfo.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                {personalInfo.phone}
              </span>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-cyan-400 hover:underline"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-purple-400 hover:underline"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>
          </div>

          {/* Skills Grid */}
          <div>
            <h2 className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider mb-3">
              TECHNICAL SKILLS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="font-bold text-slate-200">Languages:</span>{" "}
                <span className="text-slate-300">JavaScript (ES6+), Java, C++</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="font-bold text-slate-200">Frontend:</span>{" "}
                <span className="text-slate-300">React.js, Vite, HTML5, CSS3, Tailwind CSS, Responsive UI</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="font-bold text-slate-200">Backend:</span>{" "}
                <span className="text-slate-300">Node.js, Express.js, Socket.io, JWT Authentication</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="font-bold text-slate-200">Databases:</span>{" "}
                <span className="text-slate-300">MongoDB (schema design, indexing), MySQL</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="font-bold text-slate-200">Cloud & Tools:</span>{" "}
                <span className="text-slate-300">AWS (EC2, S3 Bucket, Lambda, IAM Roles), Git, Vercel, XAMPP</span>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                <span className="font-bold text-slate-200">Soft Skills:</span>{" "}
                <span className="text-slate-300">Problem-Solving, Adaptability, Teamwork</span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-3">
              EXPERIENCE
            </h2>
            {experienceData.map((exp) => (
              <div key={exp.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-bold text-white">
                    {exp.role} — <span className="text-rose-400">{exp.company}</span>
                  </h3>
                  <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-3">
              FEATURED PROJECTS
            </h2>
            <div className="space-y-4">
              {projectsData.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-bold text-white">
                      {p.title} — <span className="text-slate-300 font-normal">{p.subtitle}</span>
                    </h3>
                    <span className="text-xs font-mono text-slate-400">{p.date}</span>
                  </div>
                  <p className="text-xs text-rose-400 font-mono mb-2">
                    Tech: {p.tech.join(", ")} | Live: {p.liveUrl}
                  </p>
                  <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                    {p.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Summer Training & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider mb-3">
                CERTIFICATIONS
              </h2>
              <div className="space-y-2 text-xs">
                {certificationsData.map((c) => (
                  <div key={c.title} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                    <div className="font-bold text-slate-200">{c.title}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{c.issuer} • {c.date}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider mb-3">
                EDUCATION
              </h2>
              <div className="space-y-2 text-xs">
                {educationData.map((edu) => (
                  <div key={edu.degree} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                    <div className="font-bold text-white">{edu.institution}</div>
                    <div className="text-slate-300 text-[11px]">{edu.degree}</div>
                    <div className="text-[10px] text-rose-400 font-mono">{edu.score} • {edu.period}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
