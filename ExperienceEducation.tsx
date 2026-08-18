import React, { useState } from 'react';
import { EXPERIENCES, EDUCATIONS, CERTIFICATIONS } from '../data/portfolioData';
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  ChevronRight, 
  ExternalLink,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export const ExperienceEducation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <section id="experience" className="py-24 relative bg-black/20 dark:bg-black/20 light:bg-slate-50/70 border-y border-white/5 dark:border-white/5 light:border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-indigo-50 text-cyan-400 dark:text-cyan-400 light:text-indigo-600 border border-cyan-500/20 text-xs font-semibold tracking-wider uppercase mb-3 backdrop-blur-md">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight mb-4">
            Experience & Education Timeline
          </h2>
          <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-3xl">
            A chronological track record of leadership roles, engineering architecture milestones, academic research, and industry certifications.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-3 mb-12">
          <button
            id="tab-experience-btn"
            onClick={() => setActiveTab('experience')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeTab === 'experience'
                ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/25'
                : 'bg-white/[0.04] dark:bg-white/[0.04] light:bg-white text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/10 border border-white/10 dark:border-white/10 light:border-slate-200'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Work Experience ({EXPERIENCES.length})</span>
          </button>

          <button
            id="tab-education-btn"
            onClick={() => setActiveTab('education')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeTab === 'education'
                ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/25'
                : 'bg-white/[0.04] dark:bg-white/[0.04] light:bg-white text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/10 border border-white/10 dark:border-white/10 light:border-slate-200'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Education & Certs ({EDUCATIONS.length + CERTIFICATIONS.length})</span>
          </button>
        </div>

        {/* Content Section */}
        {activeTab === 'experience' ? (
          <div className="relative pl-6 sm:pl-10 space-y-12 before:absolute before:left-2 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-indigo-500 before:to-transparent">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                id={`experience-item-${exp.id}`}
                className="relative group animate-in fade-in slide-in-from-left-4 duration-300"
              >
                {/* Timeline node */}
                <div className="absolute -left-[30px] sm:-left-[38px] top-1.5 w-4 h-4 rounded-full bg-[#050506] border-2 border-cyan-400 group-hover:scale-125 group-hover:bg-cyan-400 transition-all duration-200 shadow-sm shadow-cyan-500/40" />

                {/* Experience Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-2xl backdrop-blur-xl hover:border-cyan-500/40 transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 mb-4 pb-4 border-b border-white/10 dark:border-white/10 light:border-slate-100">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900">
                          {exp.role}
                        </h3>
                        {exp.badge && (
                          <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                            {exp.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-cyan-400 dark:text-cyan-400 light:text-indigo-600 flex items-center gap-2">
                        <span>{exp.company}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-slate-400 font-normal text-xs">{exp.type}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Accomplishments */}
                  <div className="space-y-2.5 mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Key Highlights & Architecture Achievements
                    </h4>
                    {exp.achievements.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack pills */}
                  <div className="pt-4 border-t border-white/10 dark:border-white/10 light:border-slate-100 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-800 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in duration-300">
            {/* Academic Degrees */}
            <div>
              <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900 mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                <span>Academic Degrees & Research</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {EDUCATIONS.map((edu) => (
                  <div
                    key={edu.id}
                    id={`edu-item-${edu.id}`}
                    className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 shadow-2xl backdrop-blur-xl flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          {edu.period}
                        </span>
                        {edu.gpa && (
                          <span className="text-xs font-mono text-slate-400">
                            GPA: <strong className="text-white dark:text-white light:text-slate-900">{edu.gpa}</strong>
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg font-bold text-white dark:text-white light:text-slate-900 mb-1">
                        {edu.degree}
                      </h4>
                      <div className="text-sm font-semibold text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-1">
                        {edu.field}
                      </div>
                      <div className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mb-4">
                        {edu.institution} • {edu.location}
                      </div>

                      {edu.honors && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs font-medium mb-4">
                          <Sparkles className="w-3 h-3 text-cyan-400" />
                          <span>{edu.honors}</span>
                        </div>
                      )}

                      <ul className="space-y-2 text-xs text-slate-300 dark:text-slate-300 light:text-slate-700">
                        {edu.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-cyan-400 font-bold">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Matrix */}
            <div>
              <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900 mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-400" />
                <span>Industry Certifications & Accreditations</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    id={`cert-${cert.id}`}
                    className="p-5 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 flex flex-col justify-between hover:border-cyan-500/40 transition-colors backdrop-blur-xl shadow-xl"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <Award className="w-5 h-5 text-cyan-400" />
                        <span className="text-xs font-mono text-slate-400">{cert.year}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-900 leading-snug mb-2">
                        {cert.title}
                      </h4>
                      <div className="text-xs text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-3">
                        {cert.issuer}
                      </div>
                    </div>

                    {cert.credentialId && (
                      <div className="pt-3 border-t border-white/10 dark:border-white/10 light:border-slate-100 text-[11px] font-mono text-slate-400 truncate">
                        ID: {cert.credentialId}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
