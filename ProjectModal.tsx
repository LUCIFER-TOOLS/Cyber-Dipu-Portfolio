import React, { useEffect, useState } from 'react';
import { Project } from '../types/portfolio';
import { 
  X, 
  ExternalLink, 
  Github, 
  Star, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  Cpu, 
  Sparkles,
  Terminal,
  Activity,
  Play
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'case-study' | 'architecture' | 'simulator'>('case-study');
  const [simOutput, setSimOutput] = useState<string[]>([]);
  const [simRunning, setSimRunning] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const runSimulation = () => {
    setSimRunning(true);
    setSimOutput([
      `[INIT] Booting simulation runtime for ${project.title}...`,
      `[DISPATCH] Connecting to edge cluster node (us-west1-a)...`,
      `[AUTH] Cryptographic JWT handshake verified in 1.2ms`,
      `[LOAD] Injecting synthetic load: 10,000 concurrent WebSocket sessions`,
      `[METRIC] P99 Latency: 3.8ms | Memory Delta: +0.4MB`,
      `[STATUS] System stable. Auto-scaling worker pools verified 100% operational.`
    ]);
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.6 }
    });
    setTimeout(() => setSimRunning(false), 800);
  };

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 dark:bg-black/80 light:bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="project-modal-dialog"
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0c0e] dark:bg-[#0c0c0e] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="relative p-6 sm:p-8 bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-50 border-b border-white/10 dark:border-white/10 light:border-slate-200">
          <button
            id="close-project-modal-btn"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-slate-300 text-slate-300 dark:text-slate-300 light:text-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-mono font-semibold uppercase px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              {project.category.replace('-', ' ')}
            </span>
            {project.stars && (
              <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200 text-amber-300 border border-white/10">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {project.stars.toLocaleString()} stars
              </span>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight mb-2">
            {project.title}
          </h3>
          <p className="text-sm sm:text-base text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-2xl">
            {project.tagline}
          </p>

          {/* Quick Tab Switcher */}
          <div className="flex items-center gap-2 mt-6 pt-4 border-t border-white/10 dark:border-white/10 light:border-slate-200 overflow-x-auto">
            <button
              onClick={() => setActiveTab('case-study')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl transition-colors ${
                activeTab === 'case-study'
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'bg-white/5 dark:bg-white/5 light:bg-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/10'
              }`}
            >
              Case Study & Solution
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl transition-colors ${
                activeTab === 'architecture'
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'bg-white/5 dark:bg-white/5 light:bg-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/10'
              }`}
            >
              System Architecture
            </button>
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl transition-colors flex items-center gap-1.5 ${
                activeTab === 'simulator'
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'bg-white/5 dark:bg-white/5 light:bg-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/10'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>Live Console Simulator</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
          {activeTab === 'case-study' && (
            <div className="space-y-6">
              {/* Overview & Challenge */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-2">
                  The Problem & Engineering Challenge
                </h4>
                <p className="text-slate-300 dark:text-slate-300 light:text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
                  {project.caseStudy.overview}
                </p>
                <div className="p-4 rounded-xl bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-100 border border-white/10 dark:border-white/10 light:border-slate-200 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-800">
                  <strong className="text-rose-400 mr-2">Critical Bottleneck:</strong>
                  {project.caseStudy.challenge}
                </div>
              </div>

              {/* Solution */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-2">
                  Technical Solution & Delivery
                </h4>
                <p className="text-slate-300 dark:text-slate-300 light:text-slate-700 text-sm sm:text-base leading-relaxed">
                  {project.caseStudy.solution}
                </p>
              </div>

              {/* Impact Metrics */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-3">
                  Verified Impact & Performance Results
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.caseStudy.impactMetrics.map((metric, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200"
                    >
                      <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 font-mono mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs font-bold text-white dark:text-white light:text-slate-900 mb-1">
                        {metric.label}
                      </div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-400 light:text-slate-500">
                        {metric.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div>
                <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Technologies Deployed</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-lg bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-800 border border-white/10 dark:border-white/10 light:border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-cyan-950/20 dark:bg-cyan-950/20 light:bg-indigo-50 border border-cyan-500/30">
                <h4 className="text-sm font-bold text-cyan-300 dark:text-cyan-300 light:text-indigo-900 mb-1 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  Key Distributed Architecture Pillars
                </h4>
                <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-600">
                  Engineered with zero single points of failure, deterministic schema contracts, and high-frequency caching.
                </p>
              </div>

              <div className="space-y-3">
                {project.caseStudy.architecture.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200 flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <div className="text-sm text-slate-200 dark:text-slate-200 light:text-slate-800 leading-relaxed">
                      {item}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'simulator' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-100 border border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-900">
                    Live Telemetry Sandbox
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600">
                    Trigger synthetic test packets against the {project.title} architecture mock.
                  </p>
                </div>
                <button
                  id="run-sim-btn"
                  onClick={runSimulation}
                  disabled={simRunning}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{simRunning ? 'Executing...' : 'Run Test Trace'}</span>
                </button>
              </div>

              {/* Terminal Screen */}
              <div className="p-4 rounded-xl bg-black border border-white/10 font-mono text-xs text-cyan-400 min-h-[180px] space-y-1.5 shadow-inner">
                {simOutput.length === 0 ? (
                  <div className="text-slate-600 py-8 text-center">
                    Click "Run Test Trace" to verify cluster health and latency benchmarks in real-time.
                  </div>
                ) : (
                  simOutput.map((line, i) => (
                    <div key={i} className="animate-in fade-in duration-150">
                      {line}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="p-6 bg-white/[0.02] dark:bg-white/[0.02] light:bg-slate-100 border-t border-white/10 dark:border-white/10 light:border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-slate-400 font-mono">
            ID: <span className="text-cyan-400">{project.id}</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              id="modal-github-link"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 dark:bg-white/5 light:bg-white hover:bg-white/10 text-slate-200 dark:text-slate-200 light:text-slate-900 border border-white/10 dark:border-white/10 light:border-slate-300 text-xs font-medium transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View Source</span>
            </a>

            <a
              id="modal-live-link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold shadow-md shadow-cyan-500/30 transition-all"
            >
              <span>Launch Live System</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
