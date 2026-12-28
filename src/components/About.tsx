import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { personalInfo } from '../data';
import rahadPortrait from '../assets/images/rahad_clean_portrait.jpg';
import { TiltCard } from './TiltCard';

export const About = () => {
  const pillars = [
    {
      label: "Practical Experience",
      detail: "Building business sites, landing pages, and WooCommerce stores through agency and freelance collaborations."
    },
    {
      label: "Problem-Solving Mindset",
      detail: "Structuring dynamic layouts, custom fields, and integrations around how real teams update and use their sites."
    },
    {
      label: "Attention to Detail",
      detail: "Careful responsive spacing, typography balance, and thorough visual checks before launch."
    },
    {
      label: "Quality Commitment",
      detail: "Clean builds focused on clarity, maintainability, and dependable user experience."
    }
  ];

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 bg-[#070B16]/40 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[150px] opacity-20"
        style={{ background: 'radial-gradient(circle, #609DFB, transparent 70%)' }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Real Portrait framed in multi-layer 3D architectural depth */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Floating offset 3D depth backplane */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute w-full max-w-[390px] h-[94%] rounded-[30px] border border-[#609DFB]/25 bg-gradient-to-br from-[#609DFB]/10 to-[#A14CFF]/10 translate-x-4 translate-y-4 pointer-events-none"
            />
            <TiltCard maxTilt={7} className="relative z-10 w-full max-w-[390px] rounded-[30px] glass-panel p-4">
              <div className="relative rounded-[22px] overflow-hidden aspect-[4/4.3] bg-[#0B1224] depth-pop-sm">
                <img
                  src={rahadPortrait}
                  alt={personalInfo.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle measured contrast scrim along bottom edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060A15]/90 via-[#060A15]/30 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between depth-pop">
                  <div>
                    <p className="font-display font-bold text-[17px] text-[#F4F7FF] leading-tight">
                      {personalInfo.name}
                    </p>
                    <p className="text-[12.5px] text-[#9BA6C1] mt-0.5">
                      WordPress &amp; Elementor Developer
                    </p>
                  </div>
                  <span className="font-mono-num text-[11px] text-[#609DFB]">Remote</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right: Editorial Bio & Principles */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-5 text-[13px] font-medium text-[#A9C6FF]">
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>About Me</span>
            </div>

            <h2 className="font-display font-bold text-[clamp(2rem,3.4vw,3rem)] text-[#F4F7FF] leading-[1.12] tracking-[-0.025em] mb-6">
              More Than a Website Developer.
            </h2>

            <div className="space-y-4 text-[15.5px] md:text-[16.5px] leading-[1.75] text-[#9BA6C1] max-w-[62ch] mb-10">
              <p>
                I'm Rahad Hassan, a dedicated WordPress developer specializing in Elementor,
                WooCommerce, responsive web design, and modern business website solutions.
                My goal isn't just to publish pages — it's to build digital foundations that
                present your brand with confidence and support measurable inquiries.
              </p>
              <p>
                Through hands-on agency and client work, I pair clean visual structure with
                thoughtful technical setup — from custom fields and reusable templates to
                mobile-first responsiveness and AI-assisted workflow implementation — so
                your website stays fast, flexible, and effortless to manage.
              </p>
            </div>

            {/* Clean hairline-divided grid (no nested cards-within-cards) */}
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6 pt-6 border-t border-white/[0.08] mb-10">
              {pillars.map((item) => (
                <div key={item.label}>
                  <h3 className="font-display font-semibold text-[15.5px] text-[#F4F7FF] mb-1.5">
                    {item.label}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#8E9AB8]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="btn-primary-luxury inline-flex items-center gap-2.5 text-[14.5px] font-semibold px-6 py-3.5 rounded-xl min-h-[46px]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#work"
                className="btn-secondary-luxury inline-flex items-center gap-2 text-[14.5px] font-semibold px-6 py-3.5 rounded-xl min-h-[46px]"
              >
                <span>View Selected Work</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
