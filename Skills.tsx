import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { 
  Layout, 
  Server, 
  Bot, 
  Cloud, 
  Palette, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  Cpu,
  Star
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Layout,
  Server,
  Bot,
  Cloud,
  Palette
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCategories = SKILL_CATEGORIES.map((cat) => {
    if (selectedCategory !== 'all' && cat.id !== selectedCategory) {
      return null;
    }
    const filteredSkills = cat.skills.filter((s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filteredSkills.length === 0 && searchQuery.trim() !== '') {
      return null;
    }
    return {
      ...cat,
      skills: filteredSkills
    };
  }).filter(Boolean);

  const totalSkillsCount = SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0);

  return (
    <section id="skills" className="py-24 relative bg-black/20 dark:bg-black/20 light:bg-slate-50/70 border-y border-white/5 dark:border-white/5 light:border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-indigo-50 text-cyan-400 dark:text-cyan-400 light:text-indigo-600 border border-cyan-500/20 text-xs font-semibold tracking-wider uppercase mb-3 backdrop-blur-md">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight mb-4">
            Skills, Tooling & Expertise Matrix
          </h2>
          <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-3xl">
            A comprehensive overview of production-tested proficiencies across modern frontend frameworks, distributed backend runtimes, generative AI agents, and cloud infrastructure.
          </p>
        </div>

        {/* Filter Toolbar & Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-12">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            <button
              id="skill-filter-all"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                selectedCategory === 'all'
                  ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/25 font-bold'
                  : 'bg-white/[0.04] dark:bg-white/[0.04] light:bg-white text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-slate-100 border border-white/10 dark:border-white/10 light:border-slate-200'
              }`}
            >
              All Domains ({totalSkillsCount})
            </button>

            {SKILL_CATEGORIES.map((cat) => {
              const IconComp = CATEGORY_ICONS[cat.icon] || Layout;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`skill-filter-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    isSelected
                      ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/25 font-bold'
                      : 'bg-white/[0.04] dark:bg-white/[0.04] light:bg-white text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-slate-100 border border-white/10 dark:border-white/10 light:border-slate-200'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{cat.title}</span>
                  <span className="text-[11px] opacity-70">({cat.skills.length})</span>
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="skill-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. React, Go, Docker)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] dark:bg-white/[0.04] light:bg-white text-white dark:text-white light:text-slate-900 placeholder:text-slate-500 border border-white/10 dark:border-white/10 light:border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-xs sm:text-sm shadow-inner transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white font-mono"
              >
                clear
              </button>
            )}
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="space-y-10">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category) => {
              if (!category) return null;
              const IconComp = CATEGORY_ICONS[category.icon] || Layout;

              return (
                <div
                  key={category.id}
                  id={`skill-category-block-${category.id}`}
                  className="rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white p-6 sm:p-8 border border-white/10 dark:border-white/10 light:border-slate-200 shadow-2xl backdrop-blur-xl"
                >
                  {/* Category Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-white/10 dark:border-white/10 light:border-slate-100 gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-indigo-50 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900">
                          {category.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    <span className="self-start sm:self-auto text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-white/10">
                      {category.skills.length} core proficiencies
                    </span>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {category.skills.map((skill) => {
                      const levelLabel =
                        skill.level >= 95 ? 'Mastery' : skill.level >= 90 ? 'Expert' : 'Advanced';

                      return (
                        <div
                          key={skill.name}
                          id={`skill-item-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                          className="p-4 rounded-xl bg-[#0c0c0e]/80 dark:bg-[#0c0c0e]/80 light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200/80 hover:border-cyan-500/40 transition-all duration-200 group"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5">
                              {skill.highlight && (
                                <Star className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/20" />
                              )}
                              <span className="text-sm font-semibold text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                                {skill.name}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-400 light:text-slate-500">
                                {skill.experience}
                              </span>
                              <span
                                className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${
                                  skill.level >= 95
                                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                                    : skill.level >= 90
                                    ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                                    : 'bg-white/5 text-slate-300'
                                }`}
                              >
                                {levelLabel} • {skill.level}%
                              </span>
                            </div>
                          </div>

                          {/* Animated Progress Bar */}
                          <div className="w-full h-2 bg-white/10 dark:bg-white/10 light:bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 rounded-full transition-all duration-700 group-hover:opacity-100"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-16 bg-white/[0.03] dark:bg-white/[0.03] light:bg-white rounded-2xl border border-white/10 dark:border-white/10 light:border-slate-200">
              <Search className="w-10 h-10 text-slate-500 mx-auto mb-3" />
              <h4 className="text-lg font-bold text-white dark:text-white light:text-slate-800">
                No matching skills found
              </h4>
              <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500 mt-1 mb-4">
                Try searching for a different keyword or resetting your filter.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-black text-xs font-bold hover:bg-cyan-400 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
