import React from 'react';
import { motion } from 'framer-motion';

const ease = [0.23, 1, 0.32, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'article' | 'figure' | 'section';
}

/** Muncul sekali saat masuk layar: hanya opacity + transform (ringan di HP). */
export function Reveal({ children, delay = 0, y = 24, className, as = 'div' }: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, ease, delay }}>
      {children}
    </Comp>);

}
