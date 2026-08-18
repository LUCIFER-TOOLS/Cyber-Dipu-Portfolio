import React, { useEffect } from 'react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATIONS, CERTIFICATIONS, SKILL_CATEGORIES } from '../data/portfolioData';
import { 
  X, 
  Printer, 
  Download, 
  ExternalLink, 
  Mail, 
  MapPin, 
  Github, 
  Linkedin,
  FileCheck,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 }
    });
    window.print();
  };

  const handleDownloadText = () => {
    const resumeText = `
${PERSONAL_INFO.name.toUpperCase()}
${PERSONAL_INFO.title}
Location: ${PERSONAL_INFO.location} | Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}

============================================================
EXECUTIVE SUMMARY
============================================================
${PERSONAL_INFO.shortBio}

============================================================
EXPERIENCE
============================================================
${EXPERIENCES.map(
  (e) => `
${e.role.toUpperCase()} — ${e.company} (${e.period})
Location: ${e.location} | Role Type: ${e.type}
${e.description}
Achievements:
${e.achievements.map((a) => `  * ${a}`).join('\n')}
Technologies: ${e.technologies.join(', ')}
`
).join('\n')}

============================================================
EDUCATION
============================================================
${EDUCATIONS.map(
  (edu) => `
${edu.degree} in ${edu.field}
${edu.institution} (${edu.period}) | GPA: ${edu.gpa || 'N/A'}
Honors: ${edu.honors || 'N/A'}
`
).join('\n')}

============================================================
CERTIFICATIONS
============================================================
${CERTIFICATIONS.map((c) => `* ${c.title} — ${c.issuer} (${c.year})`).join('\n')}
    `.trim();

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Alex_Rivera_Staff_Engineer_Resume.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="resume-modal-dialog"
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#050506] dark:bg-[#050506] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Action Header */}
        <div className="p-4 sm:p-6 bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-50 border-b border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-between backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-cyan-400" />
            <span className="font-bold text-sm sm:text-base text-white dark:text-white light:text-slate-900">
              Curriculum Vitae / Resume
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold shadow-md shadow-cyan-500/20 transition-all"
              title="Print / Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Print / Save PDF</span>
            </button>

            <button
              id="resume-download-txt-btn"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-200 hover:bg-white/10 text-slate-200 dark:text-slate-200 light:text-slate-800 text-xs font-medium border border-white/10 transition-colors"
              title="Download plain text format"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Plain Text</span>
            </button>

            <button
              id="close-resume-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-200 hover:bg-white/10 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-1 font-sans text-slate-200 dark:text-slate-200 light:text-slate-900">
          
          {/* Header Info */}
          <div className="border-b border-white/10 dark:border-white/10 light:border-slate-200 pb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white dark:text-white light:text-slate-950 mb-1">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-semibold text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-3">
              {PERSONAL_INFO.title}
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-indigo-400" />
                {PERSONAL_INFO.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3 text-cyan-400" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1">
                <Github className="w-3 h-3 text-slate-300" />
                {PERSONAL_INFO.github.replace('https://', '')}
              </span>
              <span className="flex items-center gap-1">
                <Linkedin className="w-3 h-3 text-cyan-400" />
                {PERSONAL_INFO.linkedin.replace('https://', '')}
              </span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-2">
              Executive Summary
            </h2>
            <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
              {PERSONAL_INFO.shortBio} Proven track record leading multidisciplinary teams across distributed cloud backends, microservices, sub-second web frontends, and generative AI LLM agents with 99.99% uptime SLAs.
            </p>
          </div>

          {/* Core Technical Matrix */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-3">
              Technical Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="p-3 rounded-xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200">
                  <div className="font-bold text-white dark:text-white light:text-slate-900 mb-1">
                    {cat.title}
                  </div>
                  <div className="text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed">
                    {cat.skills.map((s) => s.name).join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-4">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                    <div>
                      <strong className="text-sm font-bold text-white dark:text-white light:text-slate-900">
                        {exp.role}
                      </strong>{' '}
                      — <span className="text-cyan-400 font-semibold">{exp.company}</span>
                    </div>
                    <span className="font-mono text-slate-400">{exp.period}</span>
                  </div>

                  <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-700">
                    {exp.description}
                  </p>

                  <ul className="space-y-1 text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 pl-4 list-disc">
                    {exp.achievements.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <div className="text-[11px] font-mono text-cyan-400/80 pt-1">
                    Stack: {exp.technologies.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10 dark:border-white/10 light:border-slate-200">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-3">
                Education
              </h2>
              {EDUCATIONS.map((edu) => (
                <div key={edu.id} className="mb-4 text-xs">
                  <div className="font-bold text-white dark:text-white light:text-slate-900">
                    {edu.degree} — {edu.field}
                  </div>
                  <div className="text-slate-400">
                    {edu.institution} ({edu.period})
                  </div>
                  {edu.honors && <div className="text-cyan-400 text-[11px] mt-0.5">{edu.honors}</div>}
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-3">
                Certifications
              </h2>
              <div className="space-y-2 text-xs">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="text-slate-300 dark:text-slate-300 light:text-slate-700">
                    <strong className="text-white dark:text-white light:text-slate-900">{cert.title}</strong>
                    <div className="text-[11px] text-slate-400">{cert.issuer} • {cert.year}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
