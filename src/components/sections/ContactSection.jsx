import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  Send, 
  Copy, 
  Check, 
  Sparkles, 
  ArrowUpRight 
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../ui/Icons";
import { personalInfo } from "../../data/portfolioData";
import SpotlightCard from "../ui/SpotlightCard";
import MagneticButton from "../ui/MagneticButton";
import { launchConfetti } from "../ui/ConfettiLauncher";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    launchConfetti();
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    launchConfetti();
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    // Simulate sending message
    setSubmitted(true);
    launchConfetti();
    setTimeout(() => {
      // open mailto client
      const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        formState.subject || `Message from ${formState.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
      )}`;
      window.location.href = mailtoLink;
    }, 500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="ambient-blob-1 top-10 left-10" />
      <div className="ambient-blob-2 bottom-10 right-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Let's Build Something Great</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get In <span className="text-gradient-watermelon">Touch</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Open to software engineering roles, full-stack freelance projects, and AI/Cloud collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Channels & Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card with Quick Copy */}
            <SpotlightCard
              spotlightColor="rgba(255, 59, 105, 0.2)"
              borderColor="rgba(255, 59, 105, 0.4)"
              className="p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400">DIRECT EMAIL</span>
                    <p className="text-sm font-bold text-white">{personalInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a
                    href={personalInfo.socials.email}
                    className="p-2 rounded-lg bg-rose-500 hover:bg-rose-600 text-white transition-colors"
                    title="Send Email"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </SpotlightCard>

            {/* Phone & WhatsApp Card */}
            <SpotlightCard
              spotlightColor="rgba(16, 185, 129, 0.2)"
              borderColor="rgba(16, 185, 129, 0.4)"
              className="p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400">PHONE & WHATSAPP</span>
                    <p className="text-sm font-bold text-white">{personalInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyPhone}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a
                    href={personalInfo.socials.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors flex items-center gap-1 text-xs font-semibold"
                    title="Chat on WhatsApp"
                  >
                    <WhatsappIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </SpotlightCard>

            {/* Social Grid */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-[#0a0e1a]/90 border border-cyan-500/20 hover:border-cyan-400/50 hover:bg-cyan-500/5 transition-all duration-300 flex flex-col justify-between group shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <LinkedinIcon className="w-6 h-6 text-cyan-400" />
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400">CONNECT ON</span>
                  <p className="text-sm font-bold text-white group-hover:text-cyan-300">LinkedIn</p>
                </div>
              </a>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-[#0a0e1a]/90 border border-purple-500/20 hover:border-purple-400/50 hover:bg-purple-500/5 transition-all duration-300 flex flex-col justify-between group shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <GithubIcon className="w-6 h-6 text-purple-400" />
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400">EXPLORE CODE</span>
                  <p className="text-sm font-bold text-white group-hover:text-purple-300">GitHub</p>
                </div>
              </a>
            </div>

            {/* Availability Status Card */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-emerald-300">
                  Ready to Start Immediately
                </p>
                <p className="text-[11px] text-slate-300">
                  Available for full-time frontend, backend, or full-stack software engineer roles.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(255, 59, 105, 0.15)"
              borderColor="rgba(255, 59, 105, 0.3)"
              className="p-6 sm:p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
              <p className="text-xs text-slate-400 mb-6">
                Fill out the details below to open a direct email thread or initiate a conversation.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Message Prepared!</h4>
                  <p className="text-xs text-slate-300">
                    Your default mail client has been opened with your message to Prashant Kumar.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5">
                        YOUR NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1.5">
                        YOUR EMAIL
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl glass-input text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">
                      SUBJECT
                    </label>
                    <input
                      type="text"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      placeholder="Project Opportunity / Job Offer"
                      className="w-full px-4 py-3 rounded-xl glass-input text-xs sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">
                      MESSAGE
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Hi Prashant, we would love to discuss a developer role or full-stack project with you..."
                      className="w-full px-4 py-3 rounded-xl glass-input text-xs sm:text-sm resize-none"
                    />
                  </div>

                  <MagneticButton
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white text-sm font-semibold shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </MagneticButton>
                </form>
              )}
            </SpotlightCard>
          </div>

        </div>

      </div>
    </section>
  );
}
