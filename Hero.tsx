import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  ArrowRight, 
  Terminal, 
  Sparkles, 
  FileText, 
  Mail, 
  Check, 
  Copy, 
  ExternalLink,
  Code2,
  Shield,
  Activity,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTab, setActiveTab] = useState<'architecture' | 'code' | 'benchmarks'>('architecture');

  // Typewriter effect
  useEffect(() => {
    const fullRole = PERSONAL_INFO.roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullRole.substring(0, currentText.length + 1));
        setTypingSpeed(80);

        if (currentText === fullRole) {
          // Pause at full word
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setCurrentText(fullRole.substring(0, currentText.length - 1));
        setTypingSpeed(40);

        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.7 }
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background Ambient Glows and Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[450px] bg-gradient-to-tr from-cyan-500/20 via-indigo-600/15 to-purple-600/15 rounded-full blur-[130px] opacity-70 animate-pulse-glow" />
        <div className="absolute top-2/3 right-10 w-[350px] h-[350px] bg-indigo-500/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-cyan-500/15 rounded-full blur-[100px]" />
        
        {/* Subtle grid lines pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]" 
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Typewriter & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Badge */}
            <div
              id="hero-availability-badge"
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-cyan-500/30 text-xs font-medium mb-6 shadow-sm shadow-cyan-500/10 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <span className="tracking-wide text-xs">{PERSONAL_INFO.status}</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white dark:text-white light:text-slate-900 leading-[1.12] mb-4">
              Building resilient <br />
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                distributed systems
              </span>{' '}
              & interfaces.
            </h1>

            {/* Dynamic Typewriter Role */}
            <div className="h-10 sm:h-12 flex items-center mb-6 text-xl sm:text-2xl font-mono text-slate-300 dark:text-slate-300 light:text-slate-700 font-semibold">
              <span className="text-cyan-400 mr-2">&gt;</span>
              <span className="text-white dark:text-white light:text-slate-900">{currentText}</span>
              <span className="w-2.5 h-6 bg-cyan-400 ml-1 inline-block animate-pulse" />
            </div>

            {/* Summary Bio */}
            <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed max-w-2xl mb-8">
              {PERSONAL_INFO.shortBio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 w-full sm:w-auto">
              <a
                id="hero-cta-projects"
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-black hover:bg-cyan-400 text-sm font-bold shadow-lg shadow-white/10 hover:shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>View Featured Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-cta-contact"
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.04] dark:bg-white/[0.04] light:bg-white hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-slate-100 text-white dark:text-white light:text-slate-900 border border-white/10 dark:border-white/10 light:border-slate-300 text-sm font-semibold shadow-sm transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Get In Touch</span>
              </a>

              <button
                id="hero-cta-resume"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-100 hover:bg-white/[0.06] dark:hover:bg-white/[0.06] light:hover:bg-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-white/10 dark:border-white/10 light:border-slate-200 text-sm font-medium transition-all"
              >
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>Resume / CV</span>
              </button>
            </div>

            {/* Quick Contact Pill */}
            <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 font-mono">
              <span>Direct:</span>
              <button
                id="hero-copy-email-btn"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] dark:bg-white/[0.04] light:bg-slate-100 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-slate-200 border border-white/10 dark:border-white/10 light:border-slate-200 text-slate-200 dark:text-slate-200 light:text-slate-800 transition-colors"
                title="Click to copy email address"
              >
                <span>{PERSONAL_INFO.email}</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
              {copiedEmail && (
                <span className="text-cyan-400 font-sans font-medium animate-in fade-in duration-150">
                  Copied!
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Architecture & Terminal Card */}
          <div className="lg:col-span-5">
            <div
              id="hero-interactive-card"
              className="relative rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white/95 border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-2xl backdrop-blur-xl overflow-hidden"
            >
              {/* Card Header with Window Controls & Tabs */}
              <div className="flex items-center justify-between px-4 py-3 bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-100/90 border-b border-white/10 dark:border-white/10 light:border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-cyan-400/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
                    alex-node-v24.sh
                  </span>
                </div>

                {/* Tab Switcher */}
                <div className="flex items-center gap-1 bg-[#050506]/80 dark:bg-[#050506]/80 light:bg-white p-0.5 rounded-lg border border-white/10 dark:border-white/10 light:border-slate-200">
                  <button
                    onClick={() => setActiveTab('architecture')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${
                      activeTab === 'architecture'
                        ? 'bg-cyan-500 text-black font-semibold'
                        : 'text-slate-400 hover:text-slate-200 light:hover:text-slate-900'
                    }`}
                  >
                    System
                  </button>
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${
                      activeTab === 'code'
                        ? 'bg-cyan-500 text-black font-semibold'
                        : 'text-slate-400 hover:text-slate-200 light:hover:text-slate-900'
                    }`}
                  >
                    Code
                  </button>
                  <button
                    onClick={() => setActiveTab('benchmarks')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors ${
                      activeTab === 'benchmarks'
                        ? 'bg-cyan-500 text-black font-semibold'
                        : 'text-slate-400 hover:text-slate-200 light:hover:text-slate-900'
                    }`}
                  >
                    Metrics
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 font-mono text-xs">
                {activeTab === 'architecture' && (
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10 dark:border-white/10 light:border-slate-100">
                      <span className="text-slate-400">CLUSTER STATUS</span>
                      <span className="inline-flex items-center gap-1.5 text-cyan-400 font-semibold text-[11px]">
                        <Activity className="w-3 h-3 animate-pulse" />
                        HEALTHY (0.0% ERROR)
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-[#0c0c0e] dark:bg-[#0c0c0e] light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200">
                        <div className="text-[10px] text-slate-400 mb-1 flex items-center gap-1">
                          <Layers className="w-3 h-3 text-cyan-400" />
                          EDGE CONCURRENCY
                        </div>
                        <div className="text-lg font-bold text-white dark:text-white light:text-slate-900">
                          1.8M req/s
                        </div>
                        <div className="text-[10px] text-cyan-400 mt-1">↑ 14% auto-balanced</div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0c0c0e] dark:bg-[#0c0c0e] light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200">
                        <div className="text-[10px] text-slate-400 mb-1 flex items-center gap-1">
                          <Shield className="w-3 h-3 text-indigo-400" />
                          TYPE SAFETY COVERAGE
                        </div>
                        <div className="text-lg font-bold text-white dark:text-white light:text-slate-900">
                          100% Strict
                        </div>
                        <div className="text-[10px] text-indigo-400 mt-1">End-to-End RPC</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-cyan-950/20 dark:bg-cyan-950/20 light:bg-indigo-50/70 border border-cyan-500/20 text-slate-300 dark:text-slate-300 light:text-slate-700 space-y-2">
                      <div className="text-[11px] text-cyan-300 dark:text-cyan-300 light:text-indigo-900 font-semibold flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        Active Stack Highlights
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-400 dark:text-slate-400 light:text-slate-600">
                        React 19 • Next.js • TypeScript • Go Microservices • Gemini LLM Agents • PostgreSQL • Docker • WebGL
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'code' && (
                  <div className="space-y-2 text-slate-300 dark:text-slate-300 light:text-slate-800 leading-relaxed overflow-x-auto animate-in fade-in duration-200">
                    <div className="text-slate-500 dark:text-slate-500 light:text-slate-400">// Distributed Worker Pipeline in TS</div>
                    <div>
                      <span className="text-indigo-400">export const</span>{' '}
                      <span className="text-cyan-400">streamAgentInference</span> ={' '}
                      <span className="text-indigo-400">async</span> (
                    </div>
                    <div className="pl-4 text-slate-300 dark:text-slate-300 light:text-slate-700">
                      query: <span className="text-cyan-300">string</span>,
                    </div>
                    <div className="pl-4 text-slate-300 dark:text-slate-300 light:text-slate-700">
                      tools: <span className="text-indigo-300">ToolDefinition</span>[]
                    </div>
                    <div>): <span className="text-indigo-300">AsyncIterable</span>&lt;<span className="text-cyan-400">AgentEvent</span>&gt; =&gt; &#123;</div>
                    <div className="pl-4 text-slate-400 dark:text-slate-400 light:text-slate-500">
                      const consensus = await broker.evaluate(query);
                    </div>
                    <div className="pl-4 text-cyan-400">
                      return streamConsensusResponse(consensus);
                    </div>
                    <div>&#125;;</div>
                  </div>
                )}

                {activeTab === 'benchmarks' && (
                  <div className="space-y-3 animate-in fade-in duration-200">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Lighthouse Performance</span>
                        <span className="text-cyan-400 font-bold">100 / 100</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 dark:bg-white/10 light:bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-400 rounded-full w-[100%]" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">P99 Core Web Vitals (INP)</span>
                        <span className="text-indigo-400 font-bold">&lt; 18ms</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 dark:bg-white/10 light:bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full w-[96%]" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Zero-Downtime Reliability</span>
                        <span className="text-cyan-400 font-bold">99.995% SLA</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 dark:bg-white/10 light:bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full w-[99.9%]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Quick Bar */}
              <div className="px-5 py-2.5 bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-50 border-t border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  SF Bay Area, CA
                </span>
                <span className="font-mono text-cyan-400">UTC-7 (PST)</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
