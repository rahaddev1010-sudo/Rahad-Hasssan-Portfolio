import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data';
import { TiltCard } from './TiltCard';

const serviceOptions = [
  'WordPress Development',
  'Elementor Design',
  'WooCommerce Store',
  'Landing Page',
  'Speed Optimization',
  'Website Redesign',
];

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [selectedService, setSelectedService] = useState(serviceOptions[0]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitState('idle');
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('service_requested', selectedService);

    try {
      const response = await fetch('https://formspree.io/f/mwvdzavg', {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setSubmitState('success');
        form.reset();
        setTimeout(() => setSubmitState('idle'), 7000);
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello Rahad, I reviewed your portfolio and would like to discuss a project.'
  )}`;

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-[#05070F]/35 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-[520px] h-[520px] rounded-full blur-[160px] opacity-18"
        style={{ background: 'radial-gradient(circle, #609DFB, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full blur-[160px] opacity-16"
        style={{ background: 'radial-gradient(circle, #A14CFF, transparent 70%)' }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4 text-[13px] font-medium text-[#A9C6FF]">
              <span aria-hidden="true" className="w-8 h-px bg-gradient-to-r from-[#609DFB] to-[#A14CFF]" />
              <span>Contact</span>
            </div>

            <h2 className="font-display font-bold text-[clamp(2.1rem,3.6vw,3rem)] text-[#F4F7FF] leading-[1.12] tracking-[-0.025em] mb-5">
              Let's create something
              <br />
              <span className="text-gradient-accent">extraordinary.</span>
            </h2>

            <p className="text-[15.5px] leading-[1.7] text-[#9BA6C1] mb-10 max-w-[44ch]">
              Whether you need a custom WordPress website, an Elementor redesign, or a
              WooCommerce store, send a short brief and I'll respond clearly with next steps.
            </p>

            {/* Clean 3D Contact Links */}
            <div className="space-y-4">
              <TiltCard maxTilt={6} className="rounded-2xl glass-panel glass-panel-hover">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl"
                >
                  <div className="depth-pop w-11 h-11 rounded-xl bg-[#609DFB]/12 border border-[#609DFB]/28 flex items-center justify-center text-[#609DFB] shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="depth-pop-sm min-w-0">
                    <p className="text-[12px] text-[#7E8AA6]">WhatsApp</p>
                    <p className="text-[15px] font-semibold text-[#F4F7FF] truncate">
                      {personalInfo.phone}
                    </p>
                  </div>
                </a>
              </TiltCard>

              <TiltCard
                maxTilt={6}
                glowColor="rgba(161, 76, 255, 0.18)"
                className="rounded-2xl glass-panel glass-panel-hover"
              >
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl"
                >
                  <div className="depth-pop w-11 h-11 rounded-xl bg-[#A14CFF]/12 border border-[#A14CFF]/28 flex items-center justify-center text-[#C693FF] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="depth-pop-sm min-w-0">
                    <p className="text-[12px] text-[#7E8AA6]">Email</p>
                    <p className="text-[15px] font-semibold text-[#F4F7FF] truncate">
                      {personalInfo.email}
                    </p>
                  </div>
                </a>
              </TiltCard>

              <TiltCard maxTilt={6} className="rounded-2xl glass-panel glass-panel-hover">
                <a
                  href={`tel:${personalInfo.phoneRaw}`}
                  className="flex items-center gap-4 p-4 rounded-2xl"
                >
                  <div className="depth-pop w-11 h-11 rounded-xl bg-white/[0.06] border border-white/[0.14] flex items-center justify-center text-[#CFD8EC] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="depth-pop-sm min-w-0">
                    <p className="text-[12px] text-[#7E8AA6]">Direct Phone</p>
                    <p className="text-[15px] font-semibold text-[#F4F7FF] truncate">
                      {personalInfo.phone}
                    </p>
                  </div>
                </a>
              </TiltCard>

              <div className="flex items-center gap-3 pt-2 px-1 text-[13.5px] text-[#8E9AB8]">
                <MapPin className="w-4 h-4 text-[#609DFB] shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <TiltCard
              maxTilt={2.5}
              glowColor="rgba(96, 157, 251, 0.14)"
              className="glass-panel rounded-[26px] p-6 sm:p-9 md:p-11"
            >
            <h3 className="depth-pop-sm font-display font-bold text-[24px] text-[#F4F7FF] mb-1.5">
              Start a Project
            </h3>
            <p className="text-[14.5px] text-[#8E9AB8] mb-7">
              Tell me a bit about your website goals, preferred features, and target timeline.
            </p>

            {/* Interactive Service Selector Buttons */}
            <div className="mb-7">
              <p className="text-[12.5px] font-semibold text-[#9BA6C1] mb-3">
                Service needed
              </p>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((srv) => {
                  const active = selectedService === srv;
                  return (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => setSelectedService(srv)}
                      className={`px-3.5 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer min-h-[38px] border ${
                        active
                          ? 'bg-[#609DFB]/18 border-[#609DFB]/60 text-[#F4F7FF]'
                          : 'bg-white/[0.03] border-white/[0.1] text-[#9BA6C1] hover:text-[#F4F7FF] hover:border-white/[0.22]'
                      }`}
                    >
                      {srv}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {submitState === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/12 border border-emerald-400/30 text-emerald-200 text-[14px]"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Thank you. Your message has been sent and I will get back to you shortly.
                  </span>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-xl bg-rose-500/12 border border-rose-400/30 text-rose-200 text-[14px]"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    Could not send your message right now. Please try email or WhatsApp directly.
                  </span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-[12.5px] font-medium text-[#9BA6C1] block mb-2">
                    Your name *
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Smith"
                    className="w-full px-4 py-3 rounded-xl bg-[#070C1A] border border-white/[0.12] text-[#F4F7FF] placeholder-[#586580] text-[14.5px] focus:border-[#609DFB] focus:outline-none transition-colors"
                  />
                </label>

                <label className="block">
                  <span className="text-[12.5px] font-medium text-[#9BA6C1] block mb-2">
                    Email address *
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#070C1A] border border-white/[0.12] text-[#F4F7FF] placeholder-[#586580] text-[14.5px] focus:border-[#609DFB] focus:outline-none transition-colors"
                  />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="text-[12.5px] font-medium text-[#9BA6C1] block mb-2">
                    Phone / WhatsApp
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl bg-[#070C1A] border border-white/[0.12] text-[#F4F7FF] placeholder-[#586580] text-[14.5px] focus:border-[#609DFB] focus:outline-none transition-colors"
                  />
                </label>

                <label className="block">
                  <span className="text-[12.5px] font-medium text-[#9BA6C1] block mb-2">
                    Project subject *
                  </span>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="New WordPress website"
                    className="w-full px-4 py-3 rounded-xl bg-[#070C1A] border border-white/[0.12] text-[#F4F7FF] placeholder-[#586580] text-[14.5px] focus:border-[#609DFB] focus:outline-none transition-colors"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[12.5px] font-medium text-[#9BA6C1] block mb-2">
                  Project details *
                </span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Share your goals, pages needed, reference websites, or timeline..."
                  className="w-full px-4 py-3 rounded-xl bg-[#070C1A] border border-white/[0.12] text-[#F4F7FF] placeholder-[#586580] text-[14.5px] focus:border-[#609DFB] focus:outline-none transition-colors resize-none"
                />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary-luxury w-full inline-flex items-center justify-center gap-2.5 text-[15px] font-semibold px-7 py-4 rounded-xl min-h-[50px] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
