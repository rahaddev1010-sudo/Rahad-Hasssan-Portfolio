import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface SceneSection3DProps {
  children: ReactNode;
  className?: string;
}

export const SceneSection3D = ({ children, className = '' }: SceneSection3DProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Subtle physical 3D perspective glide as each section enters/leaves viewport
  const rotateX = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [6, 0, 0, -4]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0.97, 1, 1, 0.985]);
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.88, 1], [0.45, 1, 1, 0.82]);

  return (
    <div
      ref={ref}
      style={{ perspective: '1400px' }}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
          transformOrigin: 'center top',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
