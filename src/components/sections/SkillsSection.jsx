import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Code2, 
  Globe, 
  Server, 
  Database, 
  Cloud, 
  Brain, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Search, 
  Orbit, 
  LayoutGrid, 
  ExternalLink, 
  X, 
  ArrowUpRight, 
  ShieldCheck 
} from "lucide-react";
import { skillsData } from "../../data/portfolioData";
const SkillsOrbit3D = React.lazy(() => import("../3d/SkillsOrbit3D"));

function SkillsOrbitFallback() {
  return (
    <div className="relative w-full h-[520px] sm:h-[620px] lg:h-[680px] rounded-3xl bg-[#070b16]/90 border border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col items-center justify-center gap-4 text-center p-6">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-rose-500/30 border-t-rose-500 animate-spin" />
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-rose-500 to-cyan-400 opacity-80 blur-[2px] animate-pulse" />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-slate-200">Loading 3D Galaxy Engine</span>
        <span className="text-xs text-slate-500 font-mono">Interactive Three.js environment</span>
      </div>
    </div>
  );
}
import SpotlightCard from "../ui/SpotlightCard";
import HaikeiDivider from "../ui/HaikeiDivider";
import { launchConfetti } from "../ui/ConfettiLauncher";

const categoryIconMap = {
  languages: Code2,
  frontend: Globe,
  backend: Server,
  databases: Database,
  "cloud-tools": Cloud,
  "soft-skills": Brain
};

// Skill-to-project mappings for holographic inspector
const skillProjectMap = {
  "React.js": { project: "Bid Master & BirdNet", link: "#projects", desc: "Built 10+ reusable components, live auction UI, and 15+ page business site with 99/100 Lighthouse score." },
  "Vite": { project: "BirdNet & Portfolio", link: "#experience", desc: "Supercharged sub-second HMR and optimized production rollup builds." },
  "Tailwind CSS": { project: "BirdNet & Career Compass", link: "#projects", desc: "Responsive utility styling, custom glassmorphism design tokens, and dark theme UI." },
  "HTML5 & Semantic SEO": { project: "BirdNet India", link: "#experience", desc: "Delivered 90+ Lighthouse scores for SEO and Accessibility through semantic HTML5 architecture." },
  "CSS3 & Animations": { project: "Portfolio & BirdNet", link: "#experience", desc: "Keyframe shaders, glassmorphism, responsive media queries, and GPU-accelerated micro-interactions." },
  "Responsive UI/UX": { project: "All Projects", link: "#projects", desc: "Flawless scaling and touch-optimized controls across mobile, tablet, and desktop viewports." },
  "Node.js": { project: "Bid Master", link: "#projects", desc: "Architected 10+ RESTful APIs with Express.js and Socket.io event loop handling." },
  "Express.js": { project: "Bid Master", link: "#projects", desc: "Structured route controllers, JWT authentication middlewares, and query parsers." },
  "Socket.io (Real-Time)": { project: "Bid Master", link: "#projects", desc: "Implemented sub-ms synchronized real-time bidding feeds, live timers, and anti-sniping rules." },
  "JWT Auth & Security": { project: "Bid Master", link: "#projects", desc: "Implemented Role-Based Access Control (Bidder, Seller, Admin) and password hashing." },
  "RESTful APIs": { project: "Bid Master & Career Compass", link: "#projects", desc: "Engineered scalable endpoints with validation, pagination, and error handling." },
  "Google Gemini AI API": { project: "Career Compass", link: "#projects", desc: "Engineered AI career assessment prompt engine and personalized roadmaps." },
  "MongoDB (Schema & Indexes)": { project: "Bid Master", link: "#projects", desc: "Designed 4 normalized collections with compound indexing for low latency queries." },
  "MySQL (Relational Modeling)": { project: "Career Compass", link: "#projects", desc: "Relational schema for user roles, job listings, bookmarks, and application tracking." },
  "AWS (EC2, S3, Lambda, IAM)": { project: "Cloud Infrastructure", link: "#certifications", desc: "Hands-on instance provisioning, least-privilege security policies, and S3 asset buckets." },
  "Git & GitHub": { project: "All Projects", link: "#projects", desc: "Branching strategies, pull requests, semantic versioning, and CI/CD workflows." },
  "Vercel Deployment": { project: "Bid Master & Portfolio", link: "#projects", desc: "Production deployments, serverless functions, automatic preview branches, and custom domains." },
  "XAMPP & Apache": { project: "Career Compass", link: "#projects", desc: "Local server configuration, PHP environment management, and MySQL database administration." },
  "JavaScript (ES6+)": { project: "All Full-Stack Systems", link: "#projects", desc: "Async/await patterns, WebSocket streams, and functional state operations." },
  "C++ (OOPs & DSA)": { project: "DSA Engineering Suite", link: "#projects", desc: "Mastered memory-safe data structures, recursion, sorting algorithms, and OOP patterns." },
  "Java": { project: "OOP Core Systems", link: "#education", desc: "Object-oriented design, collections framework, and algorithmic problem solving." },
  "Problem-Solving & DSA": { project: "CSE Pathshala & Hackathons", link: "#projects", desc: "Algorithmic problem solving, asymptotic optimization, and clean structural code." },
  "Adaptability & Fast Learner": { project: "Mind Sprint Hackathon", link: "#certifications", desc: "Delivered functional prototypes within 48 hours under rigorous competitive deadlines." },
  "Team Collaboration & Agile": { project: "BirdNet & University Projects", link: "#experience", desc: "Effective stakeholder communication, sprint planning, and cross-functional teamwork." }
};

export default function SkillsSection() {
  const [viewMode, setViewMode] = useState("orbit"); // "orbit" or "grid"
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [inspectedSkill, setInspectedSkill] = useState(null);

  // Flattened skill list for 3D Orbit
  const allSkillsFlat = useMemo(() => {
    const list = [];
    skillsData.categories.forEach((cat) => {
      cat.skills.forEach((sk) => {
        list.push({
          ...sk,
          categoryId: cat.id,
          categoryTitle: cat.title,
          categoryColor: cat.color
        });
      });
    });
    return list;
  }, []);

  const categories = [
    { id: "all", label: "All Sectors" },
    ...skillsData.categories.map((c) => ({ id: c.id, label: c.title }))
  ];

  const filteredCategories = useMemo(() => {
    return skillsData.categories
      .map((cat) => {
        if (selectedCategory !== "all" && cat.id !== selectedCategory) return null;

        const matchingSkills = cat.skills.filter((sk) =>
          sk.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (matchingSkills.length === 0 && searchQuery) return null;

        return {
          ...cat,
          skills: matchingSkills
        };
      })
      .filter(Boolean);
  }, [selectedCategory, searchQuery]);

  const handleSelectSkill = (skill) => {
    setInspectedSkill(skill);
    launchConfetti();
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background ambient mesh blobs */}
      <div className="ambient-blob-2 top-10 -left-20" />
      <div className="ambient-blob-1 bottom-10 -right-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono mb-3">
            <Orbit className="w-3.5 h-3.5" />
            <span>Interactive 3D Tech Orbit</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="text-gradient-watermelon">Skills & Stack</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Languages, frameworks, real-time WebSocket systems, databases, and cloud engineering tools.
          </p>
        </div>

        {/* View Switcher & Search Controls Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#0a0e1c]/80 border border-white/10 p-3 rounded-2xl backdrop-blur-xl">
          
          {/* 3D Orbit vs 2D Grid Mode Switcher */}
          <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/[0.08] w-full sm:w-auto">
            <button
              onClick={() => setViewMode("orbit")}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                viewMode === "orbit"
                  ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-md shadow-rose-500/25"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Orbit className="w-4 h-4" />
              <span>3D Galaxy Orbit</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-md shadow-rose-500/25"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>2D Matrix Grid</span>
            </button>
          </div>

          {/* Live Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. React, AWS)..."
              className="w-full pl-9 pr-4 py-2 rounded-xl glass-input text-xs font-mono placeholder-slate-500 focus:ring-0"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "text-white font-semibold shadow-lg shadow-rose-500/20"
                    : "text-slate-400 hover:text-slate-200 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeOrbitSkillCategoryTab"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 border border-rose-400/40"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Display: 3D Orbit or 2D Grid */}
        {viewMode === "orbit" ? (
          <div className="relative">
            <React.Suspense fallback={<SkillsOrbitFallback />}>
              <SkillsOrbit3D
                skillsList={allSkillsFlat}
                selectedCategory={selectedCategory}
                activeSkill={inspectedSkill}
                onSelectSkill={handleSelectSkill}
              />
            </React.Suspense>

            {/* Quick Clickable Skills Deck underneath 3D Canvas */}
            <div className="mt-6 p-5 rounded-2xl bg-[#090d18]/80 border border-white/10 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-3 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                  <span>CLICK ANY SKILL TO VIEW DETAILS & PROJECT USAGE:</span>
                </span>
                <span className="text-cyan-400">{allSkillsFlat.length} TOTAL SKILLS</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {allSkillsFlat.map((sk) => {
                  const isSelected = inspectedSkill?.name === sk.name;
                  return (
                    <button
                      key={sk.name}
                      onClick={() => handleSelectSkill(sk)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                        isSelected
                          ? "bg-rose-500 text-white shadow-lg shadow-rose-500/40 border border-rose-400"
                          : "bg-white/[0.04] text-slate-200 hover:text-white hover:bg-white/[0.08] border border-white/[0.08] hover:border-rose-500/30"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.6)]" />
                      <span>{sk.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* 2D Grid View - Clean Skill Chips Without Percentages or Badges */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredCategories.map((category) => {
                const CategoryIcon = categoryIconMap[category.id] || Layers;
                return (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                  >
                    <SpotlightCard
                      spotlightColor="rgba(255, 59, 105, 0.16)"
                      borderColor="rgba(255, 59, 105, 0.35)"
                      className="h-full p-6"
                    >
                      {/* Card Header */}
                      <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2.5 rounded-xl bg-gradient-to-tr ${category.color} text-slate-950 shadow-md`}
                          >
                            <CategoryIcon className="w-5 h-5 text-slate-950 font-bold" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-white">{category.title}</h3>
                            <span className="text-[11px] text-slate-400 font-mono">
                              {category.skills.length} skills
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Clean Skill Items List */}
                      <div className="grid grid-cols-1 gap-2.5">
                        {category.skills.map((skill) => (
                          <div
                            key={skill.name}
                            onClick={() =>
                              handleSelectSkill({
                                ...skill,
                                categoryId: category.id,
                                categoryTitle: category.title
                              })
                            }
                            className="group p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.04] hover:border-rose-500/30 transition-all flex items-center justify-between cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-200 group-hover:text-rose-400 transition-colors">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400/90 flex-shrink-0" />
                              <span>{skill.name}</span>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400 group-hover:text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity">
                              View ↗
                            </span>
                          </div>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

      </div>

      {/* Holographic Skill Inspector Modal */}
      <AnimatePresence>
        {inspectedSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setInspectedSkill(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full bg-[#0c101d] border border-rose-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(255,59,105,0.25)] relative overflow-hidden"
            >
              {/* Close button */}
              <button
                onClick={() => setInspectedSkill(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Tag Header */}
              <div className="flex items-center gap-2 text-xs font-mono text-rose-400 mb-2">
                <Orbit className="w-4 h-4 animate-spin" />
                <span>SKILL DETAILS</span>
              </div>

              <div className="mb-5 pb-3 border-b border-white/10">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {inspectedSkill.name}
                </h3>
                <span className="text-xs text-cyan-400 font-mono">
                  {inspectedSkill.categoryTitle || "Core Competency"}
                </span>
              </div>

              {/* Real-World Project Linkage */}
              {skillProjectMap[inspectedSkill.name] && (
                <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-rose-500/10 via-purple-500/10 to-cyan-500/10 border border-white/10">
                  <div className="text-xs font-mono text-rose-400 font-bold mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>APPLIED IN PRODUCTION:</span>
                  </div>
                  <p className="text-sm font-bold text-white mb-1">
                    {skillProjectMap[inspectedSkill.name].project}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {skillProjectMap[inspectedSkill.name].desc}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setInspectedSkill(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
                <a
                  href="#projects"
                  onClick={() => setInspectedSkill(null)}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-rose-500/25"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <HaikeiDivider type="wave1" color="#ff3b69" secondaryColor="#00f0ff" className="mt-16" />
    </section>
  );
}
