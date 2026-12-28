import { motion } from 'motion/react';
import {
  Globe,
  LayoutGrid,
  ShoppingCart,
  Code2,
  Palette,
  Braces,
  Database,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { technologies, type TechId } from '../data';
import { TiltCard } from './TiltCard';

const techIconMap: Record<TechId, typeof Globe> = {
  wordpress: Globe,
  elementor: LayoutGrid,
  woocommerce: ShoppingCart,
  html: Code2,
  css: Palette,
  javascript: Braces,
  acf: Database,
  cpt: Layers,
  seo: Search,
  ai: Sparkles,
};

export const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 bg-[#05070F]/35 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-120px] -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[160px] opacity-18"
        style={{ background: 'radial-gradient(circle, #609DFB, transparent 70%)' }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4 text-[13px] font-medium text-[#A9C6FF]">
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>Skills &amp; Technologies</span>
            </div>
            <h2 className="font-display font-bold text-[clamp(2rem,3.4vw,2.9rem)] text-[#F4F7FF] leading-[1.12] tracking-[-0.025em]">
              Tools Behind Every Build.
            </h2>
          </div>

          <p className="text-[15.5px] leading-[1.65] text-[#9BA6C1] max-w-[44ch]">
            A focused toolkit spanning WordPress architecture, visual page building,
            eCommerce workflows, front-end fundamentals, and structured SEO.
          </p>
        </div>

        {/* 10 Floating Interactive Tech Cards — zero fake skill percentages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {technologies.map((tech, idx) => {
            const Icon = techIconMap[tech.id];
            const isViolet = idx % 2 === 1;
            return (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={9}
                  glowColor={isViolet ? 'rgba(161, 76, 255, 0.2)' : 'rgba(96, 157, 251, 0.2)'}
                  className="glass-panel glass-panel-hover rounded-[20px] p-5 h-full flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 border depth-pop ${
                        isViolet
                          ? 'bg-[#A14CFF]/14 border-[#A14CFF]/35 text-[#C693FF]'
                          : 'bg-[#609DFB]/14 border-[#609DFB]/35 text-[#86B6FF]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="font-display font-semibold text-[16.5px] text-[#F4F7FF] leading-snug mb-1 depth-pop-sm">
                      {tech.name}
                    </h3>
                    <p className="text-[12px] font-medium text-[#7E8AA6] mb-3">
                      {tech.group}
                    </p>
                    <p className="text-[13.5px] leading-[1.6] text-[#8E9AB8]">
                      {tech.summary}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
