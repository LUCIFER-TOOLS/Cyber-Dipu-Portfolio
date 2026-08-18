import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO, NAV_LINKS } from '../data/portfolioData';
import { 
  ArrowUp, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  Heart, 
  Sparkles, 
  Activity,
  Code
} from 'lucide-react';

export const Footer: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#050506] dark:bg-[#050506] light:bg-white border-t border-white/10 dark:border-white/10 light:border-slate-200 py-16 text-slate-400 dark:text-slate-400 light:text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 dark:border-white/10 light:border-slate-200">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 p-[1.5px]">
                <div className="w-full h-full bg-[#050506] dark:bg-[#050506] light:bg-white rounded-[10px] flex items-center justify-center font-bold text-white dark:text-white light:text-slate-900 font-mono text-sm">
                  AR
                </div>
              </div>
              <span className="font-bold text-base text-white dark:text-white light:text-slate-900 font-sans">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-sm leading-relaxed">
              Senior Full-Stack Engineer & Product Architect specialized in high-performance distributed systems, generative AI engines, and human-centered design.
            </p>

            {/* Edge Cluster Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-white/10 dark:border-white/10 light:border-slate-200 text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>All Systems Operational • Edge Global CDN</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-slate-200 dark:text-slate-200 light:text-slate-900 font-semibold">
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-cyan-400 transition-colors text-xs"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Socials & Connect */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-slate-200 dark:text-slate-200 light:text-slate-900 font-semibold">
              Connect
            </div>
            <div className="flex items-center gap-2 text-slate-300 dark:text-slate-300 light:text-slate-700">
              <a
                id="footer-github"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-white/10 hover:text-cyan-400 border border-white/10 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                id="footer-linkedin"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-white/10 hover:text-cyan-400 border border-white/10 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                id="footer-twitter"
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-white/10 hover:text-cyan-400 border border-white/10 transition-colors"
                aria-label="Twitter Profile"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                id="footer-email"
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-white/10 hover:text-cyan-400 border border-white/10 transition-colors"
                aria-label="Send Direct Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left text-slate-500 dark:text-slate-500 light:text-slate-500">
            © {new Date().getFullYear()} Alex Rivera. Crafted with precision, TypeScript, React 19 & Tailwind.
          </div>

          {/* Smooth Back to Top with Scroll Indicator */}
          <button
            id="back-to-top-btn"
            onClick={scrollToTop}
            className="group flex items-center gap-3 px-3.5 py-2 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-white/10 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white border border-white/10 dark:border-white/10 light:border-slate-200 transition-all active:scale-95"
            aria-label="Scroll back to top"
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              {/* Circular SVG Progress */}
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-white/10 dark:text-white/10 light:text-slate-300"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-cyan-400"
                  strokeDasharray={`${scrollProgress}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <ArrowUp className="w-2.5 h-2.5 absolute text-slate-300 group-hover:text-cyan-400 transition-colors" />
            </div>
            <span className="font-mono text-xs font-semibold">Back to Top</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
