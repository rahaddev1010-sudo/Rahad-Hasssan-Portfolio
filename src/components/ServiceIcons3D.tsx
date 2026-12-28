import type { ServiceIconId } from '../data';

interface IconProps {
  id: ServiceIconId;
}

export const ServiceIcon3D = ({ id }: IconProps) => {
  const gradBlueViolet = `grad-bv-${id}`;
  const gradSurface = `grad-surf-${id}`;
  const gradTop = `grad-top-${id}`;

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradBlueViolet} x1="8" y1="6" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#609DFB" />
          <stop offset="100%" stopColor="#A14CFF" />
        </linearGradient>
        <linearGradient id={gradSurface} x1="10" y1="10" x2="46" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B2848" />
          <stop offset="100%" stopColor="#0C1324" />
        </linearGradient>
        <linearGradient id={gradTop} x1="14" y1="8" x2="42" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#609DFB" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#A14CFF" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Beveled 3D base plinth */}
      <rect x="4" y="6" width="48" height="46" rx="14" fill="#060A15" />
      <rect
        x="4"
        y="4"
        width="48"
        height="46"
        rx="14"
        fill={`url(#${gradSurface})`}
        stroke="rgba(148,163,184,0.22)"
        strokeWidth="1"
      />
      <rect
        x="5"
        y="5"
        width="46"
        height="22"
        rx="13"
        fill={`url(#${gradTop})`}
      />

      {id === 'wordpress' && (
        <g>
          <path d="M28 14L40 21V35L28 42L16 35V21L28 14Z" fill="#0B1328" stroke={`url(#${gradBlueViolet})`} strokeWidth="1.6" />
          <path d="M28 14L40 21L28 28L16 21L28 14Z" fill="#609DFB" fillOpacity="0.22" />
          <circle cx="28" cy="28" r="7.5" stroke="#F4F7FF" strokeWidth="1.6" />
          <path d="M23.5 24.5L26 32L28.2 26.2L30.4 32L32.8 24.5" stroke="#609DFB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {id === 'elementor' && (
        <g>
          <rect x="15" y="15" width="26" height="26" rx="6" fill="#0D1429" stroke={`url(#${gradBlueViolet})`} strokeWidth="1.6" />
          <rect x="20" y="20" width="4.5" height="16" rx="1.5" fill="#F4F7FF" />
          <rect x="27.5" y="20" width="8.5" height="3.8" rx="1.5" fill="#A14CFF" />
          <rect x="27.5" y="26.1" width="8.5" height="3.8" rx="1.5" fill="#609DFB" />
          <rect x="27.5" y="32.2" width="8.5" height="3.8" rx="1.5" fill="#F4F7FF" fillOpacity="0.85" />
        </g>
      )}

      {id === 'woocommerce' && (
        <g>
          <path d="M16 19H20L22.8 31.5H36.5L39 22.5H21.2" stroke={`url(#${gradBlueViolet})`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22.8 31.5L21.2 22.5H39L36.5 31.5H22.8Z" fill="#609DFB" fillOpacity="0.22" />
          <circle cx="24.5" cy="36.5" r="2.2" fill="#F4F7FF" />
          <circle cx="34.5" cy="36.5" r="2.2" fill="#A14CFF" />
          <path d="M26 26.5H34" stroke="#F4F7FF" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {id === 'landing' && (
        <g>
          <rect x="13" y="16" width="30" height="24" rx="4.5" fill="#0B1328" stroke={`url(#${gradBlueViolet})`} strokeWidth="1.5" />
          <path d="M13 22H43" stroke="rgba(148,163,184,0.3)" strokeWidth="1.2" />
          <rect x="17" y="26" width="13" height="2.8" rx="1.4" fill="#F4F7FF" />
          <rect x="17" y="31" width="9" height="2.2" rx="1.1" fill="#9BA6C1" />
          <rect x="33" y="26" width="6" height="10" rx="2" fill={`url(#${gradBlueViolet})`} />
        </g>
      )}

      {id === 'redesign' && (
        <g>
          <rect x="14" y="20" width="18" height="18" rx="4" fill="#0D1428" stroke="rgba(148,163,184,0.45)" strokeWidth="1.4" />
          <rect x="22" y="14" width="20" height="18" rx="4" fill="#131F3E" stroke={`url(#${gradBlueViolet})`} strokeWidth="1.6" />
          <path d="M27 21H37M27 25.5H33" stroke="#F4F7FF" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18 33L22 29" stroke="#609DFB" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}

      {id === 'speed' && (
        <g>
          <path d="M15 33C15 25.8203 20.8203 20 28 20C35.1797 20 41 25.8203 41 33" stroke="rgba(148,163,184,0.28)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 33C15 25.8203 20.8203 20 28 20C31.8 20 35.2 21.6 37.6 24.2" stroke={`url(#${gradBlueViolet})`} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M28 32L35 23.5" stroke="#F4F7FF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="28" cy="32.5" r="3" fill="#609DFB" />
        </g>
      )}

      {id === 'responsive' && (
        <g>
          <rect x="13" y="17" width="24" height="17" rx="3.5" fill="#0B1328" stroke={`url(#${gradBlueViolet})`} strokeWidth="1.5" />
          <path d="M19 37H31" stroke="#9BA6C1" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="31" y="23" width="12" height="18" rx="3" fill="#131F3E" stroke="#A14CFF" strokeWidth="1.6" />
          <rect x="34" y="26.5" width="6" height="8" rx="1.2" fill="#609DFB" fillOpacity="0.3" />
          <circle cx="37" cy="37.8" r="1" fill="#F4F7FF" />
        </g>
      )}

      {id === 'ai' && (
        <g>
          <path d="M28 14L39 20.5V33.5L28 40L17 33.5V20.5L28 14Z" fill="#0C1429" stroke={`url(#${gradBlueViolet})`} strokeWidth="1.6" />
          <path d="M28 20L30.2 25.2L35.5 27L30.2 28.8L28 34L25.8 28.8L20.5 27L25.8 25.2L28 20Z" fill="#609DFB" />
          <circle cx="28" cy="27" r="2.2" fill="#F4F7FF" />
        </g>
      )}
    </svg>
  );
};
