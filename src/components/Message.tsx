'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Message() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} style={{
      minHeight: '40vh',
      background: 'var(--color-navy-deep)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-20%',
        width: '60%',
        height: '200%',
        background: 'radial-gradient(ellipse, rgba(231, 183, 198, 0.05) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '700px', margin: '0 auto' }}
        >
          {/* Decorative quote mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(4rem, 15vw, 8rem)',
              color: 'var(--color-blush)',
              opacity: 0.3,
              lineHeight: 0.5,
              marginBottom: '16px'
            }}
          >
            "
          </motion.div>

          <blockquote style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
            fontStyle: 'italic',
            color: 'var(--color-blush-light)',
            lineHeight: 1.8,
            marginBottom: '24px'
          }}>
            Behind every successful woman is a journey of perseverance,
            dedication, and the courage to pursue her dreams.
          </blockquote>

          <cite style={{
            display: 'block',
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            fontStyle: 'normal',
            color: 'var(--color-dusty-blue)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase'
          }}>
            — A celebration of Leen's achievement
          </cite>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ marginTop: '40px' }}
        >
          <div className="divider" style={{ margin: '0 auto' }}>
            <div className="divider-line" />
            <div className="divider-diamond" />
            <div className="divider-line" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}