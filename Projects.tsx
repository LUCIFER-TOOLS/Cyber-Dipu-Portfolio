import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Star, 
  Sparkles, 
  ArrowUpRight, 
  Search,
  Eye,
  SlidersHorizontal,
  Layers,
  ChevronRight
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'All Systems' },
    { id: 'ai-systems', label: 'AI & Agents' },
    { id: 'full-stack', label: 'Full-Stack' },
    { id: 'cloud-infra', label: 'Cloud & Infra' },
    { id: 'ui-ux', label: 'Design Systems' }
  ];

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-indigo-50 text-cyan-400 dark:text-cyan-400 light:text-indigo-600 border border-cyan-500/20 text-xs font-semibold tracking-wider uppercase mb-3 backdrop-blur-md">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Production Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white dark:text-white light:text-slate-900 tracking-tight mb-4">
            Featured Systems & Applications
          </h2>
          <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-3xl">
            A curated selection of complex distributed applications, high-throughput data visualizers, open-source design systems, and agentic AI pipelines built and shipped to production.
          </p>
        </div>

        {/* Toolbar: Category Filters & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-12">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`project-category-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    isSelected
                      ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/25 font-bold'
                      : 'bg-white/[0.04] dark:bg-white/[0.04] light:bg-white text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-slate-100 border border-white/10 dark:border-white/10 light:border-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Filter */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="project-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tags..."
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group relative flex flex-col rounded-2xl bg-white/[0.03] dark:bg-white/[0.03] light:bg-white border border-white/10 dark:border-white/10 light:border-slate-200/90 shadow-2xl backdrop-blur-xl overflow-hidden hover:border-cyan-500/40 hover:shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Card Banner / Thumbnail */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#0c0c0e]">
                <img
                  src={project.thumbnailUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-95"
                  loading="lazy"
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/40 to-transparent dark:from-[#050506] light:from-white/90 light:via-transparent`} />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="text-[11px] font-mono font-semibold uppercase px-2.5 py-1 rounded-full bg-[#050506]/90 dark:bg-[#050506]/90 light:bg-white/95 text-cyan-400 dark:text-cyan-400 light:text-indigo-600 border border-white/10 backdrop-blur-md shadow-sm">
                    {project.category.replace('-', ' ')}
                  </span>

                  {project.stars && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#050506]/90 dark:bg-[#050506]/90 light:bg-white/95 text-amber-300 border border-white/10 backdrop-blur-md">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {project.stars}
                    </span>
                  )}
                </div>

                {/* Quick Case Study Action Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-xs">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-cyan-500/40 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-200"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Architecture Case Study</span>
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs font-medium text-cyan-400 dark:text-cyan-400 light:text-indigo-600 mb-3">
                    {project.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed line-clamp-3 mb-5">
                    {project.description}
                  </p>

                  {/* Quantitative Metrics Row */}
                  <div className="grid grid-cols-3 gap-2 py-3 px-3.5 mb-5 rounded-xl bg-[#0c0c0e]/80 dark:bg-[#0c0c0e]/80 light:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200 text-center">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="flex flex-col">
                        <span className="text-xs sm:text-sm font-bold text-white dark:text-white light:text-slate-900 font-mono">
                          {metric.value}
                        </span>
                        <span className="text-[10px] text-slate-400 uppercase tracking-tight truncate">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 dark:bg-white/5 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-700 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-[11px] font-mono px-1.5 py-0.5 rounded text-slate-500">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Action Links */}
                <div className="pt-4 border-t border-white/10 dark:border-white/10 light:border-slate-200 flex items-center justify-between">
                  <button
                    id={`project-study-btn-${project.id}`}
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 dark:hover:text-cyan-300 light:hover:text-indigo-600 flex items-center gap-1 transition-colors"
                  >
                    <span>Case Study</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      id={`project-github-${project.id}`}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-white/10 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-cyan-400 transition-colors"
                      title="GitHub Repository"
                      aria-label={`${project.title} GitHub`}
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                    <a
                      id={`project-live-${project.id}`}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-colors"
                      title="Live System"
                      aria-label={`${project.title} Live`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white/[0.03] rounded-2xl border border-white/10">
            <Search className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-white dark:text-white light:text-slate-800">
              No projects found
            </h4>
            <p className="text-sm text-slate-400 mt-1 mb-4">
              Try adjusting your search or category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-cyan-500 text-black text-xs font-bold hover:bg-cyan-400"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Deep Dive Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
