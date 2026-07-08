'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import leenPhoto from './leen.jpg';

export default function GraduatePortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      style={{
        minHeight: '80vh',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--color-navy-deep)',
      }}
    >
      {/* Decorative radial glow behind the photo */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(231, 183, 198, 0.08) 0%, rgba(212, 175, 55, 0.04) 40%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--color-dusty-blue)',
            marginBottom: '12px',
          }}>
            The Graduate
          </p>
          <div className="divider" style={{ margin: '0 auto' }}>
            <div className="divider-line" />
            <div className="divider-diamond" />
            <div className="divider-line" />
          </div>
        </motion.div>

        {/* Portrait container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '36px',
          }}
        >
          {/* Outer decorative frame */}
          <div style={{
            position: 'relative',
            padding: '8px',
            background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-blush) 50%, var(--color-gold) 100%)',
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(231, 183, 198, 0.15), 0 0 80px rgba(212, 175, 55, 0.08)',
          }}>
            {/* Inner photo container */}
            <div style={{
              position: 'relative',
              width: 'clamp(260px, 50vw, 360px)',
              height: 'clamp(340px, 65vw, 480px)',
              borderRadius: '12px',
              overflow: 'hidden',
              background: 'var(--color-navy-deep)',
            }}>
              <Image
                src={leenPhoto}
                alt="Dr. Leen Zraiqat — Graduate Portrait"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                priority
              />

              {/* Subtle vignette overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(10, 26, 51, 0.3) 0%, transparent 40%)',
                pointerEvents: 'none',
              }} />
            </div>

            {/* Corner accents */}
            <div style={{
              position: 'absolute',
              top: '-4px',
              left: '-4px',
              width: '28px',
              height: '28px',
              borderTop: '2px solid var(--color-gold)',
              borderLeft: '2px solid var(--color-gold)',
              borderRadius: '4px 0 0 0',
            }} />
            <div style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              width: '28px',
              height: '28px',
              borderTop: '2px solid var(--color-gold)',
              borderRight: '2px solid var(--color-gold)',
              borderRadius: '0 4px 0 0',
            }} />
            <div style={{
              position: 'absolute',
              bottom: '-4px',
              left: '-4px',
              width: '28px',
              height: '28px',
              borderBottom: '2px solid var(--color-gold)',
              borderLeft: '2px solid var(--color-gold)',
              borderRadius: '0 0 0 4px',
            }} />
            <div style={{
              position: 'absolute',
              bottom: '-4px',
              right: '-4px',
              width: '28px',
              height: '28px',
              borderBottom: '2px solid var(--color-gold)',
              borderRight: '2px solid var(--color-gold)',
              borderRadius: '0 0 4px 0',
            }} />
          </div>
        </motion.div>

        {/* Name and title below photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ textAlign: 'center' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.6rem, 5vw, 2.2rem)',
            fontWeight: 400,
            marginBottom: '8px',
          }}>
            <span className="foil-text">Dr. Leen Zraiqat</span>
          </h2>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1rem, 3vw, 1.2rem)',
            fontStyle: 'italic',
            color: 'var(--color-blush)',
            marginBottom: '8px',
          }}>
            Doctor of Dental Surgery
          </p>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-dusty-blue)',
          }}>
            Class of 2026
          </p>
        </motion.div>
      </div>
    </section>
  );
}
