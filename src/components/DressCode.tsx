'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const COLORS = [
  { name: 'Deep Navy', hex: '#0A1A33' },
  { name: 'Navy Blue', hex: '#1C2F57' },
  { name: 'Dusty Blue', hex: '#6E87A6' },
  { name: 'Blush Pink', hex: '#E7B7C6' },
  { name: 'Off White', hex: '#FFF4F7' },
  { name: 'Gold Accent', hex: '#D4AF37' },
  { name: 'Purple', hex: '#7B4B94' },
  { name: 'Light Green', hex: '#90EE90' },
];

function ColorSwatch({ color, index }: { color: typeof COLORS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px'
      }}
    >
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        background: color.hex,
        border: '2px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
        position: 'relative'
      }}>
        {/* Inner highlight */}
        <div style={{
          position: 'absolute',
          top: '4px',
          left: '4px',
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 100%)'
        }} />
      </div>
      <span style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '10px',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--color-dusty-blue)',
        textAlign: 'center'
      }}>
        {color.name}
      </span>
    </motion.div>
  );
}

export default function DressCode() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} style={{
      minHeight: '50vh',
      background: 'linear-gradient(180deg, var(--color-navy-deep) 0%, var(--color-navy) 100%)',
      position: 'relative'
    }}>
      {/* Subtle pattern overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(231, 183, 198, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 50%, rgba(212, 175, 55, 0.03) 0%, transparent 50%)
        `,
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.5rem, 5vw, 2rem)',
            color: 'var(--color-blush-light)',
            marginBottom: '8px'
          }}>
            Dress Code
          </h2>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            color: 'var(--color-dusty-blue)',
            marginBottom: '32px'
          }}>
            We kindly invite you to dress in colors that complement our elegant palette
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '24px',
            maxWidth: '500px',
            margin: '0 auto'
          }}
        >
          {COLORS.map((color, index) => (
            <ColorSwatch key={color.name} color={color} index={index} />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '14px',
            fontStyle: 'italic',
            color: 'var(--color-blush)',
            marginTop: '32px'
          }}
        >
          Formal attire is welcomed and encouraged
        </motion.p>
      </div>
    </section>
  );
}