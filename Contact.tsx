import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  Clock, 
  MapPin, 
  Sparkles, 
  Github, 
  Linkedin, 
  Twitter, 
  Calendar, 
  CheckCircle2, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Senior Full-Stack / Staff Architecture Role',
    budget: '$15k - $50k / Strategic Advisory',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Live San Francisco timezone clock
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: PERSONAL_INFO.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      const timeString = new Intl.DateTimeFormat([], options).format(new Date());
      setCurrentTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name or company.';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.length < 15) {
      errs.message = 'Please provide a brief message of at least 15 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 900);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.7 }
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-indigo-50 text-cyan-400 dark:text-cyan-400 light:text-indigo-600 border border-cyan-500/20 text-xs font-semibold tracking-wider uppercase mb-3 backdrop-blur-md">
            <Mail className="w-3.5 h-3.5" />
            <span>Initiate Direct Contact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight mb-4">
            Let's Build Something Exceptional
          </h2>
          <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-3xl">
            Whether you are seeking a Staff/Lead Engineer, strategic architectural advisory, or a high-performance system build, my inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Timezone Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Email Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-indigo-50 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white dark:text-white light:text-slate-900">
                    Direct Email
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
                    Response time SLA: &lt; 24 hours
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 dark:bg-black/40 light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-between gap-2 font-mono text-xs text-slate-200 dark:text-slate-200 light:text-slate-800">
                <span className="truncate">{PERSONAL_INFO.email}</span>
                <button
                  id="contact-copy-email-btn"
                  onClick={copyEmail}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-sans font-bold text-xs flex items-center gap-1.5 transition-colors shrink-0 shadow-sm shadow-cyan-500/20"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Timezone & Availability Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-2xl backdrop-blur-xl space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 dark:border-white/10 light:border-slate-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span>LOCATION</span>
                </div>
                <span className="text-xs font-mono text-slate-200 dark:text-slate-200 light:text-slate-900">
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <div className="flex items-center justify-between pb-4 border-b border-white/10 dark:border-white/10 light:border-slate-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>LOCAL TIME (PST)</span>
                </div>
                <span className="text-xs font-mono font-bold text-cyan-400">
                  {currentTime || 'Pacific Time (UTC-7)'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>STATUS</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-400">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  Available for Hire
                </span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="p-6 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-around text-slate-400 dark:text-slate-400 light:text-slate-600 backdrop-blur-xl">
              <a
                id="contact-github"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span className="text-xs font-medium">GitHub</span>
              </a>
              <a
                id="contact-linkedin"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                <span className="text-xs font-medium">LinkedIn</span>
              </a>
              <a
                id="contact-twitter"
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <Twitter className="w-5 h-5" />
                <span className="text-xs font-medium">Twitter / X</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-2xl backdrop-blur-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-900">
                    Message Dispatched Successfully!
                  </h3>
                  <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out, {formData.name}. I have received your note and will reply directly to <strong className="text-cyan-400 font-mono">{formData.email}</strong> within 24 hours.
                  </p>
                  <div className="pt-4">
                    <button
                      id="reset-form-btn"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          subject: 'Senior Full-Stack / Staff Architecture Role',
                          budget: '$15k - $50k / Strategic Advisory',
                          message: ''
                        });
                      }}
                      className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors border border-white/10"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
                        Your Name / Organization <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="contact-input-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        placeholder="e.g. Sarah Connor / Anthropic"
                        className={`w-full px-4 py-3 rounded-xl bg-black/40 dark:bg-black/40 light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 border ${
                          errors.name ? 'border-rose-500 ring-1 ring-rose-500' : 'border-white/10 dark:border-white/10 light:border-slate-300'
                        } focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500/50 text-sm`}
                      />
                      {errors.name && (
                        <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
                        Your Email <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="contact-input-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="e.g. sarah@organization.com"
                        className={`w-full px-4 py-3 rounded-xl bg-black/40 dark:bg-black/40 light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 border ${
                          errors.email ? 'border-rose-500 ring-1 ring-rose-500' : 'border-white/10 dark:border-white/10 light:border-slate-300'
                        } focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500/50 text-sm`}
                      />
                      {errors.email && (
                        <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Inquiry Type */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-select-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 dark:bg-black/40 light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 border border-white/10 dark:border-white/10 light:border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                      >
                        <option value="Senior Full-Stack / Staff Architecture Role" className="bg-[#0c0c0e] text-white">
                          Full-Time Staff / Lead Role
                        </option>
                        <option value="Contract / Strategic Advisory" className="bg-[#0c0c0e] text-white">
                          Contract / Strategic Advisory
                        </option>
                        <option value="Generative AI & Agent Architecture" className="bg-[#0c0c0e] text-white">
                          AI System / LLM Architecture
                        </option>
                        <option value="General Collaboration & Coffee" className="bg-[#0c0c0e] text-white">
                          General Tech Chat / Collaboration
                        </option>
                      </select>
                    </div>

                    {/* Timeline / Budget */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
                        Project Scale / Budget
                      </label>
                      <select
                        id="contact-select-budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 dark:bg-black/40 light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 border border-white/10 dark:border-white/10 light:border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
                      >
                        <option value="Full-time Compensation (SF/Remote)" className="bg-[#0c0c0e] text-white">
                          Full-time Compensation (SF / Remote)
                        </option>
                        <option value="$15k - $50k / Strategic Advisory" className="bg-[#0c0c0e] text-white">
                          $15k – $50k (Advisory / MVP)
                        </option>
                        <option value="$50k+ Enterprise Architecture" className="bg-[#0c0c0e] text-white">
                          $50k+ Enterprise Architecture
                        </option>
                        <option value="Open / Exploring Options" className="bg-[#0c0c0e] text-white">
                          Open / Exploring Options
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2">
                      Project Details / Message <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="contact-input-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Share a brief overview of your team's goals, tech stack, or engineering challenges..."
                      className={`w-full px-4 py-3 rounded-xl bg-black/40 dark:bg-black/40 light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 border ${
                        errors.message ? 'border-rose-500 ring-1 ring-rose-500' : 'border-white/10 dark:border-white/10 light:border-slate-300'
                      } focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500/50 text-sm leading-relaxed`}
                    />
                    {errors.message && (
                      <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Transmitting Payload...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
