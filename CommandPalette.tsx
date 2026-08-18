import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { 
  Search, 
  Command, 
  ArrowRight, 
  Sun, 
  Moon, 
  FileText, 
  Copy, 
  ExternalLink, 
  Github, 
  Linkedin, 
  FolderGit2, 
  Sparkles, 
  Mail,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume
}) => {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger open via parent
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 1200);
  };

  const navItems = [
    { label: 'Jump to About Me', href: '#about', icon: Sparkles },
    { label: 'Jump to Skills Matrix', href: '#skills', icon: Command },
    { label: 'Jump to Featured Projects', href: '#projects', icon: FolderGit2 },
    { label: 'Jump to Career Experience', href: '#experience', icon: FileText },
    { label: 'Jump to Peer Recommendations', href: '#testimonials', icon: Sparkles },
    { label: 'Jump to Contact Section', href: '#contact', icon: Mail }
  ];

  const projectItems = PROJECTS.map((p) => ({
    label: `Project: ${p.title}`,
    sub: p.tagline,
    href: '#projects',
    icon: FolderGit2
  }));

  const filteredNav = navItems.filter((i) =>
    i.label.toLowerCase().includes(query.toLowerCase())
  );

  const filteredProjects = projectItems.filter((p) =>
    p.label.toLowerCase().includes(query.toLowerCase()) ||
    p.sub.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      id="command-palette-backdrop"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="command-palette-dialog"
        className="w-full max-w-xl bg-[#050506] dark:bg-[#050506] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 dark:border-white/10 light:border-slate-200 gap-3">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search (e.g. projects, resume, theme)..."
            className="w-full bg-transparent text-white dark:text-white light:text-slate-900 placeholder:text-slate-500 focus:outline-none text-sm font-sans"
          />
          <kbd className="font-mono text-[10px] px-1.5 py-0.5 bg-white/5 dark:bg-white/5 light:bg-slate-100 rounded text-slate-400 border border-white/10">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-4 text-xs">
          {/* Quick Actions */}
          <div>
            <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-cyan-400/80">
              Quick Actions
            </div>
            <div className="space-y-0.5 mt-1">
              <button
                onClick={() => {
                  toggleTheme();
                  onClose();
                }}
                className="w-full px-3 py-2 rounded-xl flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 hover:text-white transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
                  <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">Toggle</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenResume();
                }}
                className="w-full px-3 py-2 rounded-xl flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 hover:text-white transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <span>Open Full Resume / CV</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">Modal</span>
              </button>

              <button
                onClick={handleCopyEmail}
                className="w-full px-3 py-2 rounded-xl flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 hover:text-white transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  {copied ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4 text-indigo-400" />}
                  <span>{copied ? 'Copied Email Address!' : 'Copy Direct Email'}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">{PERSONAL_INFO.email}</span>
              </button>
            </div>
          </div>

          {/* Navigation Sections */}
          {filteredNav.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-cyan-400/80">
                Navigation
              </div>
              <div className="space-y-0.5 mt-1">
                {filteredNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={onClose}
                      className="w-full px-3 py-2 rounded-xl flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 hover:text-white transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-cyan-400/70" />
                        <span>{item.label}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-cyan-400/80">
                Projects
              </div>
              <div className="space-y-0.5 mt-1">
                {filteredProjects.map((proj) => (
                  <a
                    key={proj.label}
                    href={proj.href}
                    onClick={onClose}
                    className="w-full px-3 py-2 rounded-xl flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 hover:text-white transition-colors"
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold text-white dark:text-white light:text-slate-900">
                        {proj.label}
                      </span>
                      <span className="text-[11px] text-slate-500">{proj.sub}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-50 border-t border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <span>Use ⌘K or search button anytime</span>
          <span>Alex Rivera Portfolio</span>
        </div>
      </div>
    </div>
  );
};
