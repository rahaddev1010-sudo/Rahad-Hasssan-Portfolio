import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { experiences, education } from '../data';
import { TiltCard } from './TiltCard';

export const Journey = () => {
  return (
    <section
      id="journey"
      className="relative py-20 md:py-28 bg-[#05070F]/35 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4 text-[13px] font-medium text-[#A9C6FF]">
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>Experience &amp; Background</span>
            </div>
            <h2 className="font-display font-bold text-[clamp(2rem,3.4vw,2.85rem)] text-[#F4F7FF] leading-[1.12] tracking-[-0.025em]">
              Career &amp; Education.
            </h2>
          </div>

          <p className="text-[15px] leading-[1.65] text-[#9BA6C1] max-w-[42ch]">
            Hands-on agency roles building WordPress websites alongside focused web
            development certification.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-[13px] font-semibold text-[#7E8AA6] mb-4">
              Work Experience
            </h3>

            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard
                  maxTilt={5}
                  glowColor={idx % 2 === 0 ? 'rgba(96, 157, 251, 0.16)' : 'rgba(161, 76, 255, 0.16)'}
                  className="glass-panel glass-panel-hover rounded-[22px] p-6 sm:p-7"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.94] p-2 flex items-center justify-center shrink-0 depth-pop-sm">
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-[19px] text-[#F4F7FF] leading-tight">
                          {exp.role}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2 text-[13.5px] text-[#9BA6C1] mt-1">
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#609DFB] hover:text-[#A9C6FF] transition-colors font-medium"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <span aria-hidden="true" className="text-white/20">·</span>
                          <span>{exp.employmentType}</span>
                        </div>
                      </div>
                    </div>

                    <span className="font-mono-num text-[12.5px] text-[#8E9AB8] whitespace-nowrap shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-[14.5px] leading-[1.68] text-[#9BA6C1]">
                    {exp.description}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-[13px] font-semibold text-[#7E8AA6] mb-4">
              Education &amp; Certification
            </h3>

            {education.map((edu, idx) => (
              <motion.div
                key={edu.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard
                  maxTilt={5}
                  glowColor="rgba(161, 76, 255, 0.16)"
                  className="glass-panel glass-panel-hover rounded-[22px] p-6 sm:p-7"
                >
                  <span className="font-mono-num text-[12px] text-[#A14CFF] block mb-2 depth-pop-sm">
                    {edu.period}
                  </span>
                  <h4 className="font-display font-semibold text-[18px] text-[#F4F7FF] leading-snug mb-1 depth-pop-sm">
                    {edu.role}
                  </h4>
                  <p className="text-[13.5px] font-medium text-[#7DAEFF] mb-2.5">
                    {edu.company}
                  </p>
                  <p className="text-[14px] leading-[1.65] text-[#8E9AB8]">
                    {edu.description}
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
