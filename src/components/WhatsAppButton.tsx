import { MessageCircle } from 'lucide-react';
import { personalInfo } from '../data';

export const WhatsAppButton = () => {
  const whatsappUrl = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hello Rahad, I visited your portfolio and would like to discuss a project.'
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#10203F] border border-[#609DFB]/40 text-[#F4F7FF] shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:bg-[#19305C] hover:border-[#609DFB] transition-all duration-200"
    >
      <MessageCircle className="w-5 h-5 text-[#609DFB]" />
    </a>
  );
};
