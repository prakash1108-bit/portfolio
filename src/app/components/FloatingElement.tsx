import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';

interface FloatingElementProps {
  children: React.ReactNode;
  /** Depth layer 1-5. Higher = more movement. Default 2 */
  depth?: number;
  /** Base CSS position offsets */
  className?: string;
  /** Vertical float animation amplitude in px. Default 10 */
  floatAmplitude?: number;
  /** Float animation duration in seconds. Default 4 */
  floatDuration?: number;
  /** Delay before entrance in seconds */
  delay?: number;
}

/**
 * Floating element with parallax depth movement.
 * Responds to mouse position (via CSS custom properties set on parent)
 * and has a gentle idle floating animation.
 */
export default function FloatingElement({
  children,
  depth = 2,
  className = '',
  floatAmplitude = 10,
  floatDuration = 4,
  delay = 0,
}: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Scale movement based on depth (1 = subtle, 5 = dramatic)
  const multiplier = depth * 8;

  const springConfig = { stiffness: 50, damping: 30, mass: 1 };
  const moveX = useSpring(useTransform(mouseX, [0, 1], [-multiplier, multiplier]), springConfig);
  const moveY = useSpring(useTransform(mouseY, [0, 1], [-multiplier, multiplier]), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      mouseX.set(e.clientX / vw);
      mouseY.set(e.clientY / vh);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={ref}
      className={`absolute pointer-events-none select-none ${className}`}
      style={{ x: moveX, y: moveY }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: [0, 0.7, 0.5, 0.7],
        scale: 1,
        y: [0, -floatAmplitude, 0, floatAmplitude, 0],
      }}
      transition={{
        opacity: { duration: 1, delay },
        scale: { duration: 0.8, delay },
        y: {
          duration: floatDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 0.5,
        },
      }}
    >
      {children}
    </motion.div>
  );
}
