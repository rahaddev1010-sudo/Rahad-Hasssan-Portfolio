import { ArrowUp, Github, Linkedin, Facebook, Instagram } from 'lucide-react';
import { personalInfo, navLinks } from '../data';

export const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialItems = [
    { label: 'GitHub', href: personalInfo.socials.github, icon: Github },
    { label: 'LinkedIn', href: personalInfo.socials.linkedin, icon: Linkedin },
    { label: 'Facebook', href: personalInfo.socials.facebook, icon: Facebook },
    { label: 'Instagram', href: personalInfo.socials.instagram, icon: Instagram },
  ];

  return (
    <footer className="relative z-10 bg-[#04060D]/80 border-t border-white/[0.08] py-14">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/[0.07]">
          <div>
            <a
              href="#home"
              className="font-display font-bold text-[19px] text-[#F4F7FF] tracking-[-0.02em]"
            >
              {personalInfo.name}
            </a>
            <p className="text-[13.5px] text-[#8E9AB8] mt-1.5 max-w-md">
              WordPress Developer · Elementor Expert · WooCommerce Specialist
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13.5px] font-medium text-[#9BA6C1] hover:text-[#F4F7FF] transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {socialItems.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-xl bg-[#0D1426] border border-white/[0.1] text-[#9BA6C1] hover:text-[#F4F7FF] hover:border-[#609DFB]/50 flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#7E8AA6]">
          <p>© {year} {personalInfo.name}. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[#9BA6C1] hover:text-[#F4F7FF] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
