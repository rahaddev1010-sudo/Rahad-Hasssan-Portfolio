import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { testimonials, personalInfo } from '../data';
import { TiltCard } from './TiltCard';

export const Testimonials = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => setStartIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () =>
    setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const visible = [
    testimonials[startIndex % testimonials.length],
    testimonials[(startIndex + 1) % testimonials.length],
    testimonials[(startIndex + 2) % testimonials.length],
  ];

  const whatsappUrl = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hello Rahad, I reviewed your portfolio and would like to discuss a website project."
  )}`;

  return (
    <section
      id="testimonials"
      className="relative py-20 md:py-28 bg-[#070B16]/40 border-t border-white/[0.06] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4 text-[13px] font-medium text-[#A9C6FF]">
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>Client Feedback</span>
            </div>
            <h2 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] text-[#F4F7FF] leading-[1.12] tracking-[-0.025em]">
              What Clients Say.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonials"
              className="w-11 h-11 rounded-full bg-[#0D1426]/90 border border-white/[0.12] text-[#F4F7FF] hover:border-[#609DFB]/60 hover:bg-[#131E38] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="w-11 h-11 rounded-full bg-[#0D1426]/90 border border-white/[0.12] text-[#F4F7FF] hover:border-[#A14CFF]/60 hover:bg-[#131E38] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3-Card 3D Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((item, idx) => (
              <motion.div
                key={`${item.author}-${startIndex}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard
                  maxTilt={7}
                  glowColor={idx === 1 ? 'rgba(161, 76, 255, 0.2)' : 'rgba(96, 157, 251, 0.16)'}
                  className={`rounded-[22px] h-full glass-panel glass-panel-hover ${
                    idx === 1 ? 'border-[#609DFB]/35' : 'border-white/[0.1]'
                  }`}
                >
                  <blockquote className="p-7 flex flex-col justify-between h-full">
                    <p className="depth-pop-sm text-[14.5px] leading-[1.72] text-[#CFD8EC] mb-7">
                      “{item.text}”
                    </p>

                    <footer className="depth-pop-sm pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <cite className="not-italic font-display font-semibold text-[15px] text-[#F4F7FF] block truncate">
                          {item.author}
                        </cite>
                        <p className="text-[12.5px] text-[#8E9AB8] truncate mt-0.5">
                          {item.role} · {item.company}
                        </p>
                      </div>
                      <span className="text-[12px] font-medium text-[#7DAEFF] whitespace-nowrap shrink-0">
                        {item.country}
                      </span>
                    </footer>
                  </blockquote>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* High-Craft Dark Luxury 3D CTA Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <TiltCard
            maxTilt={3.5}
            glowColor="rgba(161, 76, 255, 0.18)"
            className="rounded-[28px] glass-panel"
          >
            <div className="relative overflow-hidden rounded-[28px] p-8 sm:p-11 md:p-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-[120px] opacity-28"
                style={{ background: 'radial-gradient(circle, #A14CFF, transparent 70%)' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full blur-[120px] opacity-24"
                style={{ background: 'radial-gradient(circle, #609DFB, transparent 70%)' }}
              />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <p className="depth-pop-sm text-[13px] font-medium text-[#A9C6FF] mb-3">
                    Ready when you are
                  </p>
                  <h3 className="depth-pop font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] text-white leading-[1.15] tracking-[-0.025em] mb-3">
                    Ready to Build a Website That Grows Your Business?
                  </h3>
                  <p className="depth-pop-sm text-[15.5px] leading-[1.68] text-[#B4C0D9] max-w-[56ch]">
                    Share your goals and timeline. Let's create a clean, responsive WordPress,
                    Elementor, or WooCommerce experience tailored to your brand.
                  </p>
                </div>

                <div className="depth-pop flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
                  <a
                    href="#contact"
                    className="btn-primary-luxury inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold px-7 py-3.5 rounded-xl whitespace-nowrap min-h-[48px]"
                  >
                    <span>Let's Work Together</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-luxury inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold px-6 py-3.5 rounded-xl whitespace-nowrap min-h-[48px]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#609DFB]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};
