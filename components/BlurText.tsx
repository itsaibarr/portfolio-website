"use client";

import { motion } from 'framer-motion';

interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom' | 'left' | 'right';
  onAnimationComplete?: () => void;
  className?: string;
}

export default function BlurText({
  text,
  delay = 0,
  animateBy = 'words',
  direction = 'top',
  onAnimationComplete,
  className = ''
}: BlurTextProps) {
  const items = animateBy === 'words' ? text.split(' ') : text.split('');

  const getInitialPosition = () => {
    switch (direction) {
      case 'top': return { y: 20 };
      case 'bottom': return { y: -20 };
      case 'left': return { x: 20 };
      case 'right': return { x: -20 };
      default: return { y: 20 };
    }
  };

  return (
    <motion.span
      className={className}
      whileInView="visible"
      viewport={{
        once: true,
        margin: "-50% 0px -50% 0px"
      }}
      onAnimationComplete={onAnimationComplete}
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.1,
            delayChildren: delay / 1000,
          },
        },
      }}
    >
      {items.map((item, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: {
              opacity: 0,
              filter: 'blur(10px)',
              ...getInitialPosition(),
            },
            visible: {
              opacity: 1,
              filter: 'blur(0px)',
              x: 0,
              y: 0,
              transition: {
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
              },
            },
          }}
          style={{ display: 'inline-block', marginRight: animateBy === 'words' ? '0.25em' : '0' }}
        >
          {item}
          {animateBy === 'words' && index < items.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </motion.span>
  );
}
