import { motion } from 'motion/react';
import { services } from '../data';
import { ServiceIcon3D } from './ServiceIcons3D';
import { TiltCard } from './TiltCard';

export const Services = () => {
  return (
    <section
      id="services"
      className="relative py-20 md:py-28 bg-[#05070F]/35 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[-120px] w-[540px] h-[540px] rounded-full blur-[160px] opacity-20"
        style={{ background: 'radial-gradient(circle, #A14CFF, transparent 70%)' }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4 text-[13px] font-medium text-[#A9C6FF]">
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>Services</span>
            </div>
            <h2 className="font-display font-bold text-[clamp(2rem,3.4vw,2.9rem)] text-[#F4F7FF] leading-[1.12] tracking-[-0.025em]">
              Solutions Built for Modern Businesses.
            </h2>
          </div>

          <p className="text-[15.5px] leading-[1.65] text-[#9BA6C1] max-w-[44ch]">
            End-to-end WordPress, Elementor, and WooCommerce services structured around
            clarity, responsiveness, and long-term usability.
          </p>
        </div>

        {/* 8 Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <TiltCard
                maxTilt={8}
                glowColor={idx % 2 === 0 ? 'rgba(96, 157, 251, 0.18)' : 'rgba(161, 76, 255, 0.18)'}
                className="glass-panel glass-panel-hover rounded-[22px] p-6 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-6 depth-pop">
                    <ServiceIcon3D id={service.id} />
                    <span className="font-mono-num text-[12px] text-[#647494]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-[18px] text-[#F4F7FF] leading-[1.3] mb-3 depth-pop-sm">
                    {service.title}
                  </h3>

                  <p className="text-[14px] leading-[1.65] text-[#8E9AB8] mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] text-[12px] font-medium text-[#7DAEFF]">
                  {service.valueFocus}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
