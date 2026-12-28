import ugdLogo from './assets/images/unlimited_growth_drive_logo.svg';
import intugrowLogo from './assets/images/intugrow_logo.png';
import projDigitalGrowth from './assets/images/proj_digital_growth_1798465560199.jpg';
import projCentralSurplus from './assets/images/proj_central_surplus_1798465561162.jpg';
import projCookiesCream from './assets/images/proj_cookies_cream_1798465560334.jpg';
import projReliableRoofing from './assets/images/proj_reliable_roofing_1798465560427.jpg';
import projMraConsultancy from './assets/images/proj_mra_consultancy_1798465560790.jpg';
import projIntugrow from './assets/images/proj_intugrow_1798465562010.jpg';

export interface ProjectItem {
  title: string;
  tag: 'WordPress' | 'Elementor' | 'WooCommerce';
  description: string;
  image?: string;
  link: string;
  domain: string;
  featured?: boolean;
  accent?: 'blue' | 'violet' | 'cyan' | 'indigo';
}

export const personalInfo = {
  name: "Rahad Hassan",
  role: "Professional WordPress Developer | Elementor Expert | WooCommerce Specialist",
  email: "rahadpcc@gmail.com",
  phone: "+880 1350-021488",
  phoneRaw: "+8801350021488",
  whatsappNumber: "8801350021488",
  location: "Bangladesh · Working Remotely Worldwide",
  socials: {
    github: "https://github.com/rahaddev1010-sudo",
    linkedin: "https://www.linkedin.com/in/rahad-hassan1010/",
    facebook: "https://www.facebook.com/rahadhassan.live",
    instagram: "https://www.instagram.com/rahadhassen1010/?hl=en",
  }
};

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#work' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export type ServiceIconId =
  | 'wordpress'
  | 'elementor'
  | 'woocommerce'
  | 'landing'
  | 'redesign'
  | 'speed'
  | 'responsive'
  | 'ai';

export interface ServiceItem {
  id: ServiceIconId;
  index: string;
  title: string;
  description: string;
  valueFocus: string;
}

export const services: ServiceItem[] = [
  {
    id: 'wordpress',
    index: '01',
    title: "WordPress Website Development",
    description:
      "Custom-structured WordPress websites built for stability, easy content management, and long-term business growth.",
    valueFocus: "Scalable Architecture"
  },
  {
    id: 'elementor',
    index: '02',
    title: "Elementor Website Design",
    description:
      "Clean, pixel-accurate Elementor Pro builds designed around your brand identity so your team can edit pages effortlessly.",
    valueFocus: "Editorial Precision"
  },
  {
    id: 'woocommerce',
    index: '03',
    title: "WooCommerce Development",
    description:
      "Complete online stores with organized product catalogs, smooth checkout journeys, shipping rules, and reliable payment flows.",
    valueFocus: "Conversion-Ready Stores"
  },
  {
    id: 'landing',
    index: '04',
    title: "Landing Page Design",
    description:
      "Focused campaign and lead-generation pages structured to guide visitor attention clearly toward inquiries or purchases.",
    valueFocus: "Higher Lead Clarity"
  },
  {
    id: 'redesign',
    index: '05',
    title: "Website Redesign & Revamp",
    description:
      "Transform outdated layouts into crisp, modern digital experiences while preserving your core content and search structure.",
    valueFocus: "Modern Brand Lift"
  },
  {
    id: 'speed',
    index: '06',
    title: "Website Speed Optimization",
    description:
      "Asset optimization, caching setup, and clean page structure focused on noticeably faster loading across desktop and mobile.",
    valueFocus: "Lean Performance"
  },
  {
    id: 'responsive',
    index: '07',
    title: "Responsive Website Development",
    description:
      "Mobile-first layouts engineered to adapt cleanly across phones, tablets, laptops, and large widescreen monitors.",
    valueFocus: "Every Screen Size"
  },
  {
    id: 'ai',
    index: '08',
    title: "AI-Assisted WordPress Implementation",
    description:
      "Practical AI workflow integrations, smart forms, and assisted content structures that streamline repetitive website operations.",
    valueFocus: "Smart Automation"
  }
];

export type TechId =
  | 'wordpress'
  | 'elementor'
  | 'woocommerce'
  | 'html'
  | 'css'
  | 'javascript'
  | 'acf'
  | 'cpt'
  | 'seo'
  | 'ai';

export interface TechnologyItem {
  id: TechId;
  name: string;
  group: string;
  summary: string;
}

export const technologies: TechnologyItem[] = [
  {
    id: 'wordpress',
    name: "WordPress",
    group: "Core Platform",
    summary: "Custom themes, site architecture, dynamic content, and clean backend management."
  },
  {
    id: 'elementor',
    name: "Elementor",
    group: "Visual Builder",
    summary: "Design systems, global styles, theme templates, and flexible responsive layouts."
  },
  {
    id: 'woocommerce',
    name: "WooCommerce",
    group: "eCommerce",
    summary: "Storefronts, product variations, checkout flows, and payment integrations."
  },
  {
    id: 'html',
    name: "HTML",
    group: "Markup",
    summary: "Semantic document structure built for accessibility and search readability."
  },
  {
    id: 'css',
    name: "CSS",
    group: "Styling",
    summary: "Custom styling, responsive grids, smooth transitions, and refined visual polish."
  },
  {
    id: 'javascript',
    name: "JavaScript",
    group: "Interactivity",
    summary: "Lightweight interactive UI logic, dynamic states, and enhanced user flows."
  },
  {
    id: 'acf',
    name: "ACF",
    group: "Data Modeling",
    summary: "Structured custom fields enabling effortless client-side content editing."
  },
  {
    id: 'cpt',
    name: "CPT",
    group: "Content Types",
    summary: "Organized custom post types for portfolios, services, locations, and catalogs."
  },
  {
    id: 'seo',
    name: "SEO",
    group: "Discoverability",
    summary: "Clean headings, metadata hierarchy, schema structure, and performance hygiene."
  },
  {
    id: 'ai',
    name: "AI-Assisted Development",
    group: "Modern Workflow",
    summary: "Rapid prototyping, smart integrations, and workflow automation built safely into WP."
  }
];

export const whyWorkReasons = [
  {
    index: '01',
    title: "Clean & Modern Design",
    description:
      "Every layout is built with intentional typography, clear visual hierarchy, and balanced spacing that builds immediate trust."
  },
  {
    index: '02',
    title: "Mobile-First Approach",
    description:
      "Pages are planned and tested for phones and tablets from the start, ensuring effortless browsing across every device."
  },
  {
    index: '03',
    title: "Conversion-Focused Structure",
    description:
      "Sections, service descriptions, and calls-to-action are organized naturally so visitors know exactly what to do next."
  },
  {
    index: '04',
    title: "Speed & Maintainability",
    description:
      "Lean Elementor structures, clean custom fields, and organized plugins make your site fast today and easy to manage tomorrow."
  },
  {
    index: '05',
    title: "Clear, Reliable Communication",
    description:
      "Transparent progress updates, practical problem-solving, and structured handovers with no guesswork or surprises."
  },
  {
    index: '06',
    title: "Attention to Every Detail",
    description:
      "From responsive breakpoints and form validation to cross-browser alignment, every visible interaction is reviewed carefully."
  }
];

export const experiences = [
  {
    company: "Unlimited Growth Drive",
    role: "WordPress Developer",
    period: "2024 – 2025",
    employmentType: "Full-Time · Agency",
    description:
      "WordPress Developer specializing in Elementor, responsive website design, and website customization for client projects.",
    logo: ugdLogo,
    website: "https://www.unlimitedgrowthdrive.com",
  },
  {
    company: "IntuGrow",
    role: "WordPress & Elementor Specialist",
    period: "2025 – 2026",
    employmentType: "WordPress Specialist",
    description:
      "WordPress & Elementor Specialist focused on modern website design, landing pages, and responsive layouts.",
    logo: intugrowLogo,
    website: "https://intugrow.com",
  }
];

export const education = [
  {
    role: "Professional WordPress & Web Development Certification",
    period: "2020",
    company: "Tech Academy",
    description:
      "Focused training in WordPress theme building, Elementor architecture, custom post types, WooCommerce workflows, and speed optimization."
  }
];

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'live-project';
  }
}

export const projects: ProjectItem[] = [
  {
    title: "Digital Growth Agency",
    tag: "WordPress",
    description: "Custom WordPress portal and digital growth platform built for brand presentation, SEO structure, and client inquiries.",
    image: projDigitalGrowth,
    link: "https://qseba.com/",
    domain: extractDomain("https://qseba.com/"),
    featured: true,
    accent: 'blue',
  },
  {
    title: "Central Surplus eCommerce",
    tag: "WooCommerce",
    description: "Structured eCommerce storefront and conversion-focused product browsing experience for an online surplus retailer.",
    image: projCentralSurplus,
    link: "https://yoursitehub.com/Central-Surplus-Ecommerce-Case-Study/",
    domain: extractDomain("https://yoursitehub.com/Central-Surplus-Ecommerce-Case-Study/"),
    featured: true,
    accent: 'violet',
  },
  {
    title: "Cookies & Cream Digital Menu",
    tag: "Elementor",
    description: "Ice cream and dessert franchise portal featuring visual digital menu presentation and store location discovery.",
    image: projCookiesCream,
    link: "https://cookiesandcreamfranchise.com/",
    domain: extractDomain("https://cookiesandcreamfranchise.com/"),
    featured: true,
    accent: 'cyan',
  },
  {
    title: "Reliable Roofing",
    tag: "WooCommerce",
    description: "Roofing contractor and home exterior storefront with custom quote requests and service booking flows built on WooCommerce.",
    image: projReliableRoofing,
    link: "https://idxbd.shop/woo/home-roffing/",
    domain: extractDomain("https://idxbd.shop/woo/home-roffing/"),
    featured: true,
    accent: 'blue',
  },
  {
    title: "MRA Consultancy Platform",
    tag: "WordPress",
    description: "Clean corporate website for business consulting and advisory services focused on clarity and credibility.",
    image: projMraConsultancy,
    link: "https://mra-consultancy.com/",
    domain: extractDomain("https://mra-consultancy.com/"),
    featured: true,
    accent: 'indigo',
  },
  {
    title: "Grow Online IntuGrow",
    tag: "Elementor",
    description: "Digital consulting and growth platform built with modular Elementor sections for modern brand storytelling.",
    image: projIntugrow,
    link: "https://intugrow.com/",
    domain: extractDomain("https://intugrow.com/"),
    featured: true,
    accent: 'violet',
  },
  {
    title: "You Coaching Swiss Portal",
    tag: "Elementor",
    description: "Personal development, leadership, and coaching services portal crafted with structured Swiss clarity.",
    link: "https://www.you-coaching.ch/",
    domain: extractDomain("https://www.you-coaching.ch/"),
    accent: 'blue',
  },
  {
    title: "Roofing Experience",
    tag: "Elementor",
    description: "Commercial and residential roofing showcase featuring dynamic project galleries and responsive service pages.",
    link: "https://idxbd.shop/live-project/",
    domain: extractDomain("https://idxbd.shop/live-project/"),
    accent: 'violet',
  },
  {
    title: "VT1 Construction",
    tag: "WordPress",
    description: "Professional construction, contracting, and building company website covering roofing through chimneys.",
    link: "https://vt1construction.com/",
    domain: extractDomain("https://vt1construction.com/"),
    accent: 'cyan',
  },
  {
    title: "Strata Land Clearing Solutions",
    tag: "Elementor",
    description: "Land clearing, grading, and site preparation service pages built for Colorado commercial and residential clients.",
    link: "https://strataexcavation.com/land-clearing-site-prep-colorado/",
    domain: extractDomain("https://strataexcavation.com/land-clearing-site-prep-colorado/"),
    accent: 'blue',
  },
  {
    title: "MacBook Repair Specialists",
    tag: "WordPress",
    description: "Dedicated service landing page for Apple MacBook repair and display replacement in Switzerland.",
    link: "https://pc-hilfe-zuerichsee-und-oberland.ch/macbook-display-aust/macbook-display-austausch-rapperswil/",
    domain: extractDomain("https://pc-hilfe-zuerichsee-und-oberland.ch/macbook-display-aust/macbook-display-austausch-rapperswil/"),
    accent: 'indigo',
  },
  {
    title: "Lyons National Bank SEO",
    tag: "WordPress",
    description: "Structured SEO case study focused on improving local visibility and search clarity for the banking sector.",
    link: "https://yoursitehub.com/case-studies/lyons-national-bank-seo/",
    domain: extractDomain("https://yoursitehub.com/case-studies/lyons-national-bank-seo/"),
    accent: 'blue',
  },
  {
    title: "NYS CCF Government Smartsite",
    tag: "WordPress",
    description: "Robust public-sector web platform structured around accessibility, clear navigation, and responsive speed.",
    link: "https://yoursitehub.com/case-studies/nys-ccf-government-smartsite/",
    domain: extractDomain("https://yoursitehub.com/case-studies/nys-ccf-government-smartsite/"),
    accent: 'violet',
  },
  {
    title: "Community Bank NA SEO",
    tag: "WordPress",
    description: "Technical and content SEO case study supporting organic discoverability for financial services.",
    link: "https://yoursitehub.com/case-studies/community-bank-na-seo/",
    domain: extractDomain("https://yoursitehub.com/case-studies/community-bank-na-seo/"),
    accent: 'cyan',
  },
  {
    title: "Foodlink Smartsite & SEO",
    tag: "WordPress",
    description: "Modernized website architecture and search optimization supporting local outreach and resource access.",
    link: "https://yoursitehub.com/case-studies/foodlink-smartsite-seo/",
    domain: extractDomain("https://yoursitehub.com/case-studies/foodlink-smartsite-seo/"),
    accent: 'indigo',
  },
  {
    title: "Classic Six Paid Search",
    tag: "WooCommerce",
    description: "eCommerce landing structure and campaign case study built for a focused retail brand.",
    link: "https://yoursitehub.com/case-studies/classic-six-paid-search/",
    domain: extractDomain("https://yoursitehub.com/case-studies/classic-six-paid-search/"),
    accent: 'violet',
  },
  {
    title: "USW Home Services Paid Search",
    tag: "WordPress",
    description: "Focused landing experience and paid search campaign structure targeting local home service inquiries.",
    link: "https://yoursitehub.com/case-studies/usw-home-services-paid-search/",
    domain: extractDomain("https://yoursitehub.com/case-studies/usw-home-services-paid-search/"),
    accent: 'blue',
  },
  {
    title: "Dentist Partners Platform",
    tag: "WordPress",
    description: "Patient-focused web platform for dental practices with clean service layouts and online booking paths.",
    link: "https://dentist-partners.vercel.app/",
    domain: extractDomain("https://dentist-partners.vercel.app/"),
    accent: 'cyan',
  },
  {
    title: "Brightwell Family Dental",
    tag: "Elementor",
    description: "Approachable, easy-to-navigate digital experience tailored for family dental care services.",
    link: "https://brightwell-family-dental.vercel.app/",
    domain: extractDomain("https://brightwell-family-dental.vercel.app/"),
    accent: 'blue',
  },
  {
    title: "Dental Care Portal",
    tag: "WordPress",
    description: "Clean informational portal for dental care services emphasizing patient clarity and mobile usability.",
    link: "https://dental-care-for-a-healthier.vercel.app/",
    domain: extractDomain("https://dental-care-for-a-healthier.vercel.app/"),
    accent: 'violet',
  }
];

export const testimonials = [
  {
    author: "Aisha Khan",
    role: "Marketing Lead",
    company: "CloudScale Growth",
    country: "Canada",
    text: "Our new website is faster, easier to manage, and connected with our marketing tools through automation. Rahad always explained every step clearly and delivered exactly what we needed."
  },
  {
    author: "Daniel Brooks",
    role: "CTO",
    company: "Nexus Automation Labs",
    country: "UK",
    text: "Rahad built reliable AI workflows that connected multiple platforms without any hassle. The automations have saved our team countless hours and reduced manual errors."
  },
  {
    author: "Priya Patel",
    role: "Product Manager",
    company: "Aura Commerce Tech",
    country: "Australia",
    text: "Working with Rahad was effortless. He combined WordPress development with AI automation to create a solution that improved both customer experience and our team's productivity."
  },
  {
    author: "Marcus Lindner",
    role: "Operations Director",
    company: "Nordic Living & Trade",
    country: "Germany",
    text: "He built our entire WooCommerce store with dynamic pricing calculators and custom checkout. Clean code, prompt communication, and delivered ahead of schedule."
  },
  {
    author: "Elena Vasquez",
    role: "Creative Director",
    company: "Studio Nova Media",
    country: "United States",
    text: "Outstanding attention to detail. He took our Figma prototype and translated every micro-interaction and responsive breakpoint into Elementor with complete precision."
  },
  {
    author: "James Richardson",
    role: "CEO & Co-Founder",
    company: "Apex Digital UK",
    country: "United Kingdom",
    text: "Rahad completely transformed our sluggish WordPress site into a fast, modern digital experience. Our Core Web Vitals improved significantly and bounce rate dropped immediately."
  }
];
