import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { Journey } from './components/Journey';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { GlobalSpace3D } from './components/GlobalSpace3D';
import { SceneSection3D } from './components/SceneSection3D';

const MarqueeDivider = () => {
  const items = [
    'WordPress Development',
    'Elementor Pro Design',
    'WooCommerce Stores',
    'Landing Pages',
    'Responsive Layouts',
    'Speed Optimization',
  ];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 border-y border-white/[0.08] bg-[#070B16]/55 py-4 overflow-hidden select-none"
    >
      <div className="flex w-max animate-subtle-marquee">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center gap-8 pr-8 text-[13px] font-medium text-[#9BA6C1] whitespace-nowrap"
          >
            {items.map((item) => (
              <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="w-1 h-1 rounded-full bg-[#609DFB]/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#05070F] text-[#9BA6C1] font-sans overflow-x-clip">
      {/* Persistent scroll-driven 3D WebGL world behind the entire site */}
      <GlobalSpace3D />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <MarqueeDivider />
          <SceneSection3D>
            <About />
          </SceneSection3D>
          <SceneSection3D>
            <Services />
          </SceneSection3D>
          <SceneSection3D>
            <Portfolio />
          </SceneSection3D>
          <SceneSection3D>
            <Skills />
          </SceneSection3D>
          <SceneSection3D>
            <WhyWorkWithMe />
          </SceneSection3D>
          <SceneSection3D>
            <Journey />
          </SceneSection3D>
          <SceneSection3D>
            <Testimonials />
          </SceneSection3D>
          <SceneSection3D>
            <Contact />
          </SceneSection3D>
        </main>
        <Footer />
      </div>
      <WhatsAppButton />
    </div>
  );
}
