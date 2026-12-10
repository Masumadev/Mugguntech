'use client';

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const directionMap = {
  up: { x: 0, y: 50 },
  down: { x: 0, y: -50 },
  left: { x: 50, y: 0 },
  right: { x: -50, y: 0 },
  zoom: { scale: 0.8 },
};

export default function ScrollFadeIn({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  as = 'div',
}) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const animationInitial = {
    opacity: 0,
    ...(directionMap[direction] || directionMap.up),
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={animationInitial}
      animate={inView ? { opacity: 1, x: 0, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </MotionTag>
  );
}
