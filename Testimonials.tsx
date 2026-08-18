import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { 
  Quote, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquareQuote, 
  CheckCircle, 
  Sparkles,
  LayoutGrid,
  Columns2
} from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance carousel
  useEffect(() => {
    if (viewMode !== 'carousel' || isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [viewMode, isPaused]);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-indigo-50 text-cyan-400 dark:text-cyan-400 light:text-indigo-600 border border-cyan-500/20 text-xs font-semibold tracking-wider uppercase mb-3 backdrop-blur-md">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              <span>Peer Endorsements</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight">
              What Engineering Leaders Say
            </h2>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-white/[0.03] dark:bg-white/[0.03] light:bg-slate-100 p-1 rounded-xl border border-white/10 dark:border-white/10 light:border-slate-200">
            <button
              id="testimonial-view-carousel-btn"
              onClick={() => setViewMode('carousel')}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === 'carousel'
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'text-slate-400 hover:text-white light:hover:text-slate-800'
              }`}
              title="Carousel View"
            >
              <Columns2 className="w-4 h-4" />
              <span className="hidden sm:inline">Carousel</span>
            </button>
            <button
              id="testimonial-view-grid-btn"
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-cyan-500 text-black font-bold'
                  : 'text-slate-400 hover:text-white light:hover:text-slate-800'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Grid</span>
            </button>
          </div>
        </div>

        {/* Carousel Mode */}
        {viewMode === 'carousel' ? (
          <div
            className="relative rounded-3xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-2xl backdrop-blur-xl p-8 sm:p-12 lg:p-16 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Ambient Background Accent */}
            <Quote className="absolute -top-6 -right-6 w-48 h-48 text-cyan-500/5 dark:text-cyan-500/5 light:text-indigo-900/5 pointer-events-none rotate-12" />

            <div className="relative z-10 max-w-4xl mx-auto">
              {/* Stars & Project Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                <div className="flex items-center gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                {current.projectRef && (
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    Project: {current.projectRef}
                  </span>
                )}
              </div>

              {/* Quote Content */}
              <blockquote className="text-lg sm:text-2xl lg:text-2xl font-medium text-white dark:text-white light:text-slate-900 leading-relaxed sm:leading-relaxed mb-10 min-h-[140px] flex items-center">
                "{current.content}"
              </blockquote>

              {/* Author Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-8 border-t border-white/10 dark:border-white/10 light:border-slate-200">
                <div className="flex items-center gap-4">
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-400/40 shadow-md"
                  />
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white dark:text-white light:text-slate-900">
                      {current.author}
                    </h4>
                    <p className="text-xs sm:text-sm text-cyan-400 dark:text-cyan-400 light:text-indigo-600 font-medium">
                      {current.role} • <span className="text-slate-300 dark:text-slate-300 light:text-slate-700">{current.company}</span>
                    </p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-400 light:text-slate-500 mt-0.5 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-cyan-400" />
                      {current.relationship}
                    </p>
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5 mr-2">
                    {TESTIMONIALS.map((_, idx) => (
                      <button
                        key={idx}
                        id={`testimonial-dot-${idx}`}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          currentIndex === idx
                            ? 'w-6 bg-cyan-400'
                            : 'w-2 bg-white/20 dark:bg-white/20 light:bg-slate-300 hover:bg-white/40'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    id="testimonial-prev-btn"
                    onClick={prevTestimonial}
                    className="p-3 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-white/10 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white border border-white/10 transition-colors"
                    aria-label="Previous recommendation"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    id="testimonial-next-btn"
                    onClick={nextTestimonial}
                    className="p-3 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-white/10 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white border border-white/10 transition-colors"
                    aria-label="Next recommendation"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Grid Mode */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                id={`testimonial-card-${item.id}`}
                className="p-8 rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-2xl backdrop-blur-xl flex flex-col justify-between hover:border-cyan-500/40 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    {item.projectRef && (
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                        {item.projectRef}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed mb-6">
                    "{item.content}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10 dark:border-white/10 light:border-slate-100">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-11 h-11 rounded-xl object-cover border border-cyan-500/30"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white dark:text-white light:text-slate-900">
                      {item.author}
                    </h4>
                    <p className="text-xs text-cyan-400 dark:text-cyan-400 light:text-indigo-600 font-medium">
                      {item.role} • {item.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
