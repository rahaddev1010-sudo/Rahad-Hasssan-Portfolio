import { motion } from 'motion/react';
import { whyWorkReasons } from '../data';
import { TiltCard } from './TiltCard';

export const WhyWorkWithMe = () => {
  return (
    <section
      id="why-me"
      className="relative py-20 md:py-28 bg-[#070B16]/40 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[360px] rounded-full blur-[160px] opacity-16"
        style={{ background: 'radial-gradient(circle, #A14CFF, transparent 70%)' }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-4 text-[13px] font-medium text-[#A9C6FF]">
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>Why Work With Me</span>
            </div>

            <h2 className="font-display font-bold text-[clamp(2rem,3.3vw,2.75rem)] text-[#F4F7FF] leading-[1.12] tracking-[-0.025em] mb-5">
              Built With Craft, Clarity, and Purpose.
            </h2>

            <p className="text-[15.5px] leading-[1.7] text-[#9BA6C1] max-w-[40ch]">
              Great websites feel effortless to visitors and straightforward to manage
              behind the scenes. Here is how I approach every project.
            </p>
          </div>

          {/* Right: Floating 3D Tilt Cards */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            {whyWorkReasons.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={6}
                  glowColor={idx % 2 === 0 ? 'rgba(96, 157, 251, 0.16)' : 'rgba(161, 76, 255, 0.16)'}
                  className="glass-panel glass-panel-hover rounded-[22px] p-6 h-full"
                >
                  <span className="font-mono-num text-[12px] text-[#609DFB] block mb-3 depth-pop-sm">
                    {item.index}
                  </span>
                  <h3 className="font-display font-semibold text-[19px] text-[#F4F7FF] leading-snug mb-2.5 depth-pop-sm">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.68] text-[#8E9AB8]">
                    {item.description}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
