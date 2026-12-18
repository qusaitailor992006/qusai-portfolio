import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';

/* DecryptedText — clean subtle scramble-to-lock on view/hover */
export const DecryptedText: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const [display, setDisplay] = useState(text);
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  const runDecrypt = () => {
    let iter = 0;
    const id = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '·' || ch === ',') return ch;
            if (idx < iter) return text[idx];
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join('')
      );
      iter += 0.75;
      if (iter >= text.length) {
        setDisplay(text);
        window.clearInterval(id);
      }
    }, 22);
  };

  useEffect(() => {
    if (inView) runDecrypt();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} onMouseEnter={runDecrypt} className={`inline-block font-mono ${className}`}>
      {display}
    </span>
  );
};

/* RotatingText — clean vertical slot switcher with generous line-height */
export const RotatingText: React.FC<{ words: string[]; className?: string }> = ({ words, className = '' }) => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIdx((i) => (i + 1) % words.length), 2600);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <span className={`inline-flex overflow-hidden min-h-[1.4em] items-center align-bottom ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[idx]}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-zinc-200"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/* CountUp — clean tabular-nums metric counter */
export const CountUp: React.FC<{ target: number; suffix?: string; className?: string }> = ({
  target,
  suffix = '',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {val}
      {suffix}
    </span>
  );
};

/* ScrollReveal — single restrained entrance */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);
