import React from 'react';
import { PERSONAL_INFO, CORE_PHILOSOPHIES } from '../data/portfolioData';
import { 
  Cpu, 
  Sparkles, 
  ShieldCheck, 
  Bot, 
  FileText, 
  ExternalLink, 
  Award, 
  Code2, 
  Compass, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface AboutProps {
  onOpenResume: () => void;
}

const PHILOSOPHY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Cpu,
  Sparkles,
  ShieldCheck,
  Bot
};

export const About: React.FC<AboutProps> = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-50 text-cyan-400 dark:text-cyan-400 light:text-cyan-700 border border-cyan-500/20 text-xs font-semibold tracking-wider uppercase mb-3 backdrop-blur-md">
            <Compass className="w-3.5 h-3.5" />
            <span>About The Architect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
            Bridging complex distributed backend logic with{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              world-class ergonomics.
            </span>
          </h2>
        </div>

        {/* Top Grid: Bio Story + Key Metric Counters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left: Bio Narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed text-base sm:text-lg">
            <p>
              I am a <strong className="text-white dark:text-white light:text-slate-950 font-semibold">Staff-level Full-Stack Engineer and Product Architect</strong> based in San Francisco with over 8 years of experience building mission-critical software systems that scale smoothly to millions of active daily users.
            </p>
            <p>
              My journey spans foundational early-stage startup architecture to enterprise leadership at scale. I specialize in designing high-throughput backend services in <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-mono text-sm">Node.js</span> & <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-mono text-sm">Go</span>, building reactive frontends with <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 font-mono text-sm">React 19 & Next.js</span>, and orchestrating deterministic <span className="text-indigo-400 dark:text-indigo-400 light:text-indigo-600 font-mono text-sm">Gemini AI</span> multi-agent workflows.
            </p>
            <p>
              Beyond raw code, I care deeply about the human side of software: zero-latency user feedback, mathematical typography, accessibility compliance (WCAG AAA), and empowering engineering teams through clean abstractions and rigorous design systems.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                id="about-resume-btn"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black hover:bg-cyan-400 font-bold text-sm shadow-lg shadow-white/10 hover:shadow-cyan-500/25 transition-all hover:scale-[1.02]"
              >
                <FileText className="w-4 h-4" />
                <span>View Full Resume & Credentials</span>
              </button>

              <a
                id="about-contact-btn"
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] dark:bg-white/[0.04] light:bg-slate-100 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-slate-200 text-slate-200 dark:text-slate-200 light:text-slate-800 border border-white/10 dark:border-white/10 light:border-slate-200 font-medium text-sm transition-all"
              >
                <span>Initiate Collaboration</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </div>

          {/* Right: 4 Stat Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div
                key={stat.label}
                id={`stat-card-${idx}`}
                className="p-5 sm:p-6 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-xl backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-300 group"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 font-mono mb-2 group-hover:scale-105 transition-transform origin-left">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-white dark:text-white light:text-slate-900 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Core Values & Philosophies */}
        <div>
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-900">
              Core Engineering & Architectural Pillars
            </h3>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-1">
              Guiding principles applied to every production system, pipeline, and interface.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_PHILOSOPHIES.map((philosophy) => {
              const IconComp = PHILOSOPHY_ICONS[philosophy.icon] || Sparkles;
              return (
                <div
                  key={philosophy.title}
                  id={`philosophy-${philosophy.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="p-6 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 hover:border-cyan-500/40 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-indigo-50 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-indigo-600 group-hover:text-black transition-all duration-300">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-white dark:text-white light:text-slate-900 mb-2">
                    {philosophy.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed">
                    {philosophy.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
