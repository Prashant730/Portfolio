import React, { useState, useEffect } from "react";
import { 
  Heart, 
  ArrowUp, 
  Mail, 
  Code2, 
  Cpu, 
  Sparkles, 
  MessageSquare 
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../ui/Icons";
import { personalInfo } from "../../data/portfolioData";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#04060a] border-t border-white/[0.08] pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/[0.08]">
          
          {/* Brand & Bio */}
          <div className="md:col-span-5 flex flex-col items-start text-left">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-500 to-cyan-400 p-[1.5px] shadow-md">
                <div className="w-full h-full rounded-[10px] bg-[#070a12] flex items-center justify-center font-extrabold text-sm text-white">
                  PK
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Prashant Kumar</h3>
                <p className="text-xs text-rose-400 font-mono">Full-Stack Engineer</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed mb-4">
              Building ultra-fast, modern web applications with 99/100 Lighthouse scores, WebSocket real-time systems, and AWS cloud architectures.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>IST (India): {time || "00:00:00"}</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-left">
            <div>
              <h4 className="text-xs font-mono text-slate-300 font-bold mb-3">NAVIGATION</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#hero" className="hover:text-rose-400 transition-colors">Home</a></li>
                <li><a href="#terminal" className="hover:text-rose-400 transition-colors">CLI Terminal</a></li>
                <li><a href="#skills" className="hover:text-rose-400 transition-colors">Skills</a></li>
                <li><a href="#experience" className="hover:text-rose-400 transition-colors">Experience</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono text-slate-300 font-bold mb-3">PORTFOLIO</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a></li>
                <li><a href="#certifications" className="hover:text-cyan-400 transition-colors">Certificates</a></li>
                <li><a href="#education" className="hover:text-cyan-400 transition-colors">Education</a></li>
                <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Socials & Back To Top */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between">
            <div>
              <h4 className="text-xs font-mono text-slate-300 font-bold mb-3">SOCIAL CONNECTIONS</h4>
              <div className="flex gap-2">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-400 transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 transition-colors"
                  aria-label="WhatsApp"
                >
                  <WhatsappIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.email}
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 md:mt-0 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-slate-300 flex items-center gap-1.5 transition-all hover:scale-105"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-rose-400" />
            </button>
          </div>

        </div>

        {/* Bottom Credits & Design System Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Prashant Kumar. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            <span>Crafted with</span>
            <span className="px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 font-mono text-[11px]">
              React 19
            </span>
            <span className="px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 font-mono text-[11px]">
              Three.js
            </span>
            <span className="px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 font-mono text-[11px]">
              Tailwind CSS
            </span>
            <span className="px-2 py-0.5 rounded bg-white/[0.05] text-slate-300 font-mono text-[11px]">
              Framer Motion
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
