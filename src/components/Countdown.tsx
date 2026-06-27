'use client';

import { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET_DATE = new Date('2026-08-29T18:30:00').getTime();

function calculateTimeLeft(): TimeLeft {
  const now = new Date().getTime();
  const difference = TARGET_DATE - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  };
}

function TimeUnit({ value, label, delay }: { value: number; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minWidth: 'clamp(60px, 15vw, 100px)'
      }}
    >
      <div style={{
        fontFamily: 'var(--font-serif)',
        fontSize: 'clamp(2rem, 8vw, 4rem)',
        fontWeight: 300,
        color: 'var(--color-blush-light)',
        lineHeight: 1,
        position: 'relative'
      }}>
        <span>{value.toString().padStart(2, '0')}</span>
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          style={{
            position: 'absolute',
            right: '-8px',
            top: '10%',
            fontSize: '60%',
            color: 'var(--color-blush)'
          }}
        >
          :
        </motion.span>
      </div>
      <span style={{
        fontFamily: 'var(--font-sans)',
        fontSize: 'clamp(10px, 2vw, 12px)',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--color-dusty-blue)',
        marginTop: '12px'
      }}>
        {label}
      </span>
    </motion.div>
  );
}

export default function Countdown() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} style={{
      minHeight: '60vh',
      background: 'linear-gradient(180deg, var(--color-navy-deep) 0%, var(--color-navy) 50%, var(--color-navy-deep) 100%)',
      position: 'relative'
    }}>
      {/* Decorative elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '200px',
        height: '200px',
        border: '1px solid rgba(231, 183, 198, 0.1)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '150px',
        height: '150px',
        border: '1px solid rgba(212, 175, 55, 0.1)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
            color: 'var(--color-blush-light)',
            marginBottom: '16px'
          }}>
            The Big Moment
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--color-dusty-blue)',
            marginBottom: '48px'
          }}>
            August 29, 2026 at 6:30 PM
          </p>
        </motion.div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 'clamp(8px, 3vw, 30px)',
          flexWrap: 'wrap'
        }}>
          <TimeUnit value={timeLeft.days} label="Days" delay={0} />
          <TimeUnit value={timeLeft.hours} label="Hours" delay={0.1} />
          <TimeUnit value={timeLeft.minutes} label="Minutes" delay={0.2} />
          <TimeUnit value={timeLeft.seconds} label="Seconds" delay={0.3} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ marginTop: '48px' }}
        >
          <div className="divider">
            <div className="divider-line" />
            <div className="divider-diamond" />
            <div className="divider-line" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}