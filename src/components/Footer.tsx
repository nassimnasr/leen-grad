'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <footer ref={ref} style={{
      padding: '60px 20px',
      background: 'var(--color-navy-deep)',
      textAlign: 'center',
      position: 'relative'
    }}>
      {/* Top decorative line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '120px',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--color-blush), transparent)'
      }} />

      <div className="container">
        {/* Animated flourish */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            marginBottom: '32px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          {/* Decorative elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{
              width: '12px',
              height: '12px',
              border: '1px solid var(--color-blush)',
              transform: 'rotate(45deg)'
            }}
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: '8px',
              height: '8px',
              background: 'var(--color-gold)',
              borderRadius: '50%'
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{
              width: '12px',
              height: '12px',
              border: '1px solid var(--color-gold)',
              transform: 'rotate(45deg)'
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.2rem',
            color: 'var(--color-blush-light)',
            marginBottom: '8px'
          }}>
            We can't wait to celebrate with you!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ margin: '24px 0' }}
        >
          <div className="divider" style={{ margin: '0 auto' }}>
            <div className="divider-line" />
            <div className="divider-diamond" />
            <div className="divider-line" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            color: 'var(--color-dusty-blue)',
            letterSpacing: '0.1em'
          }}
        >
          With love,<br />
          <span style={{ color: 'var(--color-blush)', fontSize: '14px' }}>The Zraiqat Family</span>
        </motion.p>

        {/* Bottom copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{
            marginTop: '40px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(110, 135, 166, 0.2)'
          }}
        >
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '11px',
            color: 'var(--color-dusty-blue)',
            opacity: 0.6
          }}>
            © 2026 Graduation Celebration. Made with love.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}