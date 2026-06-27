'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const VENUE_URL = "https://maps.app.goo.gl/gXJrWLAyFKeTvWeZA?g_st=it";

export default function EventDetails() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} style={{ minHeight: '80vh', position: 'relative' }}>
      <div className="container">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
            color: 'var(--color-blush-light)',
            marginBottom: '8px'
          }}>
            Event Details
          </h2>
          <div className="divider" style={{ margin: '16px auto' }}>
            <div className="divider-line" />
            <div className="divider-diamond" />
            <div className="divider-line" />
          </div>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '40px',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          {/* Date & Time */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              textAlign: 'center',
              padding: '32px',
              background: 'rgba(28, 47, 87, 0.3)',
              border: '1px solid rgba(231, 183, 198, 0.1)'
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              margin: '0 auto 16px',
              border: '1px solid var(--color-blush)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-blush)" strokeWidth="1.5">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.3rem',
              color: 'var(--color-blush-light)',
              marginBottom: '8px'
            }}>
              Date & Time
            </h3>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '16px',
              color: 'var(--color-dusty-blue)',
              lineHeight: 1.8
            }}>
              Saturday, August 29, 2026<br />
              <span style={{ color: 'var(--color-blush)', fontWeight: 500 }}>6:30 PM</span>
            </p>
          </motion.div>

          {/* Venue */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              textAlign: 'center',
              padding: '32px',
              background: 'rgba(28, 47, 87, 0.3)',
              border: '1px solid rgba(231, 183, 198, 0.1)'
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              margin: '0 auto 16px',
              border: '1px solid var(--color-blush)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-blush)" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.3rem',
              color: 'var(--color-blush-light)',
              marginBottom: '8px'
            }}>
              Venue
            </h3>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '16px',
              color: 'var(--color-dusty-blue)',
              lineHeight: 1.8
            }}>
              The celebration will be held<br />
              at a premier location in Amman
            </p>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ marginTop: '60px' }}
        >
          <h3 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.5rem',
            color: 'var(--color-blush-light)',
            textAlign: 'center',
            marginBottom: '24px'
          }}>
            Venue Location
          </h3>

          <a
            href={VENUE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              position: 'relative',
              borderRadius: '8px',
              overflow: 'hidden',
              textDecoration: 'none'
            }}
          >
            {/* Styled map container */}
            <div style={{
              position: 'relative',
              paddingTop: '56.25%', // 16:9 aspect ratio
              background: 'linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-deep) 100%)',
              border: '2px solid var(--color-blush)',
              borderRadius: '8px',
              boxShadow: 'var(--shadow-elevated)'
            }}>
              {/* Map placeholder with decorative elements */}
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px'
              }}>
                {/* Location icon */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  border: '2px solid var(--color-blush)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(231, 183, 198, 0.1)'
                }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-blush)" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>

                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  letterSpacing: '0.1em',
                  color: 'var(--color-dusty-blue)',
                  textTransform: 'uppercase'
                }}>
                  Tap to view on Google Maps
                </p>
              </div>

              {/* Gold corner accents */}
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                width: '24px',
                height: '24px',
                borderTop: '2px solid var(--color-gold)',
                borderLeft: '2px solid var(--color-gold)'
              }} />
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '24px',
                height: '24px',
                borderTop: '2px solid var(--color-gold)',
                borderRight: '2px solid var(--color-gold)'
              }} />
              <div style={{
                position: 'absolute',
                bottom: '12px',
                left: '12px',
                width: '24px',
                height: '24px',
                borderBottom: '2px solid var(--color-gold)',
                borderLeft: '2px solid var(--color-gold)'
              }} />
              <div style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                width: '24px',
                height: '24px',
                borderBottom: '2px solid var(--color-gold)',
                borderRight: '2px solid var(--color-gold)'
              }} />
            </div>

            {/* Get Directions Button overlay */}
            <div style={{
              position: 'absolute',
              bottom: '24px',
              right: '24px',
              padding: '12px 24px',
              background: 'var(--color-navy-deep)',
              border: '1px solid var(--color-blush)',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s ease'
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-blush)" strokeWidth="2">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-blush-light)'
              }}>
                Get Directions
              </span>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}