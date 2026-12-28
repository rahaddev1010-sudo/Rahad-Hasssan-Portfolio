import { motion } from 'motion/react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { HeroScene3D } from './HeroScene3D';

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-[820px] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-transparent"
    >
      {/* Atmospheric background layers */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid-architectural opacity-55 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 w-[640px] h-[640px] rounded-full blur-[140px] opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(96,157,251,0.45), transparent 68%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] right-[-80px] w-[620px] h-[620px] rounded-full blur-[150px] opacity-26"
        style={{ background: 'radial-gradient(circle, rgba(161,76,255,0.48), transparent 68%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05070F]/45 to-transparent"
      />

      <div className="max-w-[1280px] mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Side: Editorial Typography & CTAs */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center">
            {/* Availability indicator — quiet unboxed text with hairline bar, zero pulsing dots or pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-6 text-[13px] font-medium text-[#A9C6FF]"
            >
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>Available for Projects</span>
            </motion.div>

            {/* Primary Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[#F4F7FF] text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.08] tracking-[-0.03em] mb-6"
            >
              I Build Websites That{' '}
              <span className="text-gradient-accent">Grow Businesses.</span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-[16px] md:text-[17px] leading-[1.7] text-[#9BA6C1] max-w-[48ch] mb-9"
            >
              I'm Rahad Hassan — a WordPress developer specializing in Elementor,
              WooCommerce, and conversion-focused websites engineered for clarity,
              speed, and real business utility across every device.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a
                href="#contact"
                className="btn-primary-luxury inline-flex items-center justify-center gap-2.5 text-[14.5px] font-semibold px-7 py-3.5 rounded-xl whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Let's Work Together</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#work"
                className="btn-secondary-luxury inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold px-6 py-3.5 rounded-xl whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 text-[#609DFB]" />
              </a>
            </motion.div>

            {/* Quiet unboxed trust indicators for core skills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-[#7E8AA6]"
            >
              <span className="text-[#C6D1EA]">WordPress</span>
              <span aria-hidden="true" className="text-white/20">·</span>
              <span className="text-[#C6D1EA]">Elementor Expert</span>
              <span aria-hidden="true" className="text-white/20">·</span>
              <span className="text-[#C6D1EA]">WooCommerce</span>
              <span aria-hidden="true" className="text-white/20">·</span>
              <span className="text-[#C6D1EA]">Responsive Builds</span>
            </motion.div>
          </div>

          {/* Right Side: Interactive Three.js 3D Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 xl:col-span-7"
          >
            <HeroScene3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
