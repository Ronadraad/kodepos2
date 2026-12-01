import React from 'react';
import { motion } from 'framer-motion';

const ease = [0.23, 1, 0.32, 1] as const;

interface SplitWordsProps {
  text: string;
  className?: string;
  id?: string;
  as?: 'h1' | 'h2' | 'h3';
  stagger?: number;
}

/** Judul muncul per kata saat discroll ke layar. */
export function SplitWords({ text, className, id, as = 'h2', stagger = 0.06 }: SplitWordsProps) {
  const Comp = motion[as] as typeof motion.h2;
  return (
    <Comp
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ staggerChildren: stagger }}>
      {text.split(' ').map((word, i, arr) =>
      <React.Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%', opacity: 0 }, show: { y: 0, opacity: 1 } }}
            transition={{ duration: 0.6, ease }}>
              {word}
            </motion.span>
          </span>
          {i < arr.length - 1 && ' '}
        </React.Fragment>
      )}
    </Comp>);

}
