import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Eye, X, ChevronDown, ChevronUp, Globe } from 'lucide-react';
import { projects, type ProjectItem } from '../data';
import { TiltCard } from './TiltCard';

type FilterCategory = 'All' | 'WordPress' | 'Elementor' | 'WooCommerce';

const filters: FilterCategory[] = ['All', 'WordPress', 'Elementor', 'WooCommerce'];

const accentGradients: Record<NonNullable<ProjectItem['accent']>, string> = {
  blue: 'from-[#0D1E42] via-[#0B162E] to-[#080E1E]',
  violet: 'from-[#1C123E] via-[#10132E] to-[#080C1C]',
  cyan: 'from-[#0B2239] via-[#0B162B] to-[#070D1B]',
  indigo: 'from-[#121840] via-[#0D132B] to-[#070B18]',
};

const accentDotColors: Record<NonNullable<ProjectItem['accent']>, string> = {
  blue: '#609DFB',
  violet: '#A14CFF',
  cyan: '#38BDF8',
  indigo: '#818CF8',
};

const BrowserPreview = ({ project }: { project: ProjectItem }) => {
  const accent = project.accent ?? 'blue';
  const dot = accentDotColors[accent];

  return (
    <div className="rounded-t-[16px] overflow-hidden border-b border-white/[0.08] bg-[#080E1C]">
      {/* Browser top bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 bg-[#0B1224] border-b border-white/[0.06]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/12" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
        </div>
        <div className="flex-1 min-w-0 px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono-num text-[#7E8AA6] truncate text-center">
          {project.domain}
        </div>
        <Globe className="w-3.5 h-3.5 text-[#566482] shrink-0" aria-hidden="true" />
      </div>

      {/* Viewport */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090F20]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} website preview`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          /* Clean bespoke typographic + architectural wireframe preview for archive projects */
          <div
            className={`w-full h-full bg-gradient-to-br ${accentGradients[accent]} p-6 flex flex-col justify-between relative overflow-hidden`}
          >
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 w-44 h-44 rounded-full blur-3xl opacity-35"
              style={{ background: dot }}
            />
            <div className="relative z-10 flex items-center justify-between">
              <div className="h-2.5 w-16 rounded-full bg-white/25" />
              <div className="flex items-center gap-2">
                <div className="h-2 w-8 rounded-full bg-white/12" />
                <div className="h-2 w-8 rounded-full bg-white/12" />
                <div className="h-4 w-12 rounded-md" style={{ background: `${dot}55` }} />
              </div>
            </div>

            <div className="relative z-10 my-auto py-4">
              <p className="text-[11px] font-medium text-[#A9C6FF] mb-2">{project.tag}</p>
              <p className="font-display font-bold text-[19px] leading-tight text-[#F4F7FF] max-w-[20ch]">
                {project.title}
              </p>
              <div className="mt-3 flex flex-col gap-1.5">
                <div className="h-2 w-3/4 rounded-full bg-white/15" />
                <div className="h-2 w-1/2 rounded-full bg-white/10" />
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-2">
              <div className="h-10 rounded-lg bg-white/[0.04] border border-white/[0.08]" />
              <div className="h-10 rounded-lg bg-white/[0.04] border border-white/[0.08]" />
              <div className="h-10 rounded-lg bg-white/[0.04] border border-white/[0.08]" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.tag === activeFilter);

  const visibleProjects = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section
      id="work"
      className="relative py-20 md:py-28 bg-[#070B16]/40 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[160px] opacity-15"
        style={{ background: 'linear-gradient(90deg, #609DFB, #A14CFF)' }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4 text-[13px] font-medium text-[#A9C6FF]">
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>Featured Projects</span>
            </div>
            <h2 className="font-display font-bold text-[clamp(2rem,3.4vw,2.9rem)] text-[#F4F7FF] leading-[1.12] tracking-[-0.025em]">
              Selected Work &amp; Live Builds.
            </h2>
            <p className="text-[15.5px] leading-[1.65] text-[#9BA6C1] mt-3 max-w-[54ch]">
              Real WordPress, Elementor, and WooCommerce websites delivered for agencies,
              local service brands, consulting firms, and eCommerce stores.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter projects by platform"
            className="inline-flex items-center gap-1 p-1.5 rounded-xl bg-[#0D1426] border border-white/[0.1] self-start lg:self-end overflow-x-auto max-w-full"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setShowAll(false);
                  }}
                  className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer min-h-[40px] ${
                    active
                      ? 'bg-gradient-to-r from-[#4B8BF5] to-[#A14CFF] text-white shadow-sm'
                      : 'text-[#9BA6C1] hover:text-[#F4F7FF]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Projects Grid (6 initially, expandable via button below) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
              className="group h-full"
            >
              <TiltCard
                maxTilt={4}
                glowColor={idx % 2 === 0 ? 'rgba(96, 157, 251, 0.15)' : 'rgba(161, 76, 255, 0.15)'}
                className="glass-panel glass-panel-hover rounded-[20px] h-full flex flex-col justify-between"
              >
                <div className="flex flex-col h-full">
                  <BrowserPreview project={project} />

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Quiet unboxed metadata */}
                      <div className="flex items-center gap-2 text-[12px] font-medium text-[#7DAEFF] mb-2">
                        <span>{project.tag}</span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="text-[#7E8AA6] truncate">{project.domain}</span>
                      </div>

                      <h3 className="font-display font-bold text-[19px] text-[#F4F7FF] leading-snug mb-2.5">
                        {project.title}
                      </h3>

                      <p className="text-[14px] leading-[1.6] text-[#8E9AB8] mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-luxury inline-flex items-center justify-center gap-2 text-[13px] font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap shrink-0 min-h-[40px] flex-1"
                      >
                        <span>Live Website</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-secondary-luxury inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#A9C6FF]" />
                        <span>View Project</span>
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>

        {/* Toggle Button Below Grid */}
        {filtered.length > 6 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-secondary-luxury inline-flex items-center gap-2.5 text-[14.5px] font-semibold px-7 py-3.5 rounded-xl min-h-[46px] cursor-pointer"
            >
              <span>
                {showAll
                  ? 'Show Less'
                  : `View All ${filtered.length} Projects`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 text-[#609DFB]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#609DFB]" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#03050C]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-[24px] glass-panel border border-white/[0.15]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#090E1C]/90 border border-white/15 text-[#F4F7FF] hover:border-[#609DFB] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <BrowserPreview project={selectedProject} />

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#7DAEFF] mb-2">
                  <span>{selectedProject.tag}</span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span className="text-[#9BA6C1]">{selectedProject.domain}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display font-bold text-[24px] sm:text-[28px] text-[#F4F7FF] mb-3"
                >
                  {selectedProject.title}
                </h3>

                <p className="text-[15px] leading-[1.7] text-[#9BA6C1] mb-8 max-w-[60ch]">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-luxury inline-flex items-center gap-2 text-[14px] font-semibold px-6 py-3 rounded-xl min-h-[44px]"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="btn-secondary-luxury inline-flex items-center gap-2 text-[14px] font-semibold px-5 py-3 rounded-xl min-h-[44px] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
