'use client';

import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';

interface RSVPFormData {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  message: string;
}

export default function RSVPForm() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<RSVPFormData>({
    defaultValues: {
      attending: 'yes',
      guests: 1,
      message: ''
    }
  });

  const attending = watch('attending');

  const onSubmit = async (data: RSVPFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={ref} style={{
      minHeight: '80vh',
      background: 'linear-gradient(180deg, var(--color-navy) 0%, var(--color-navy-deep) 100%)',
      position: 'relative'
    }}>
      {/* Decorative elements */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--color-blush), transparent)'
      }} />

      <div className="container" style={{ maxWidth: '600px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
            color: 'var(--color-blush-light)',
            marginBottom: '8px'
          }}>
            RSVP
          </h2>
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            color: 'var(--color-dusty-blue)'
          }}>
            Kindly respond by August 15, 2026
          </p>
          <div className="divider" style={{ margin: '16px auto' }}>
            <div className="divider-line" />
            <div className="divider-diamond" />
            <div className="divider-line" />
          </div>
        </motion.div>

        {submitStatus === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              textAlign: 'center',
              padding: '48px 32px',
              background: 'rgba(28, 47, 87, 0.5)',
              border: '1px solid var(--color-blush)'
            }}
          >
            <div style={{
              width: '64px',
              height: '64px',
              margin: '0 auto 24px',
              border: '2px solid var(--color-blush)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-blush)" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.5rem',
              color: 'var(--color-blush-light)',
              marginBottom: '8px'
            }}>
              Thank You!
            </h3>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              color: 'var(--color-dusty-blue)'
            }}>
              Your response has been received. We look forward to celebrating with you!
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit(onSubmit)}
            style={{
              background: 'rgba(28, 47, 87, 0.3)',
              padding: '40px',
              border: '1px solid rgba(231, 183, 198, 0.1)'
            }}
          >
            {/* Name field */}
            <div className="form-group">
              <label className="form-label" htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                className="form-input"
                placeholder="Enter your full name"
                {...register('name', { required: 'Name is required' })}
              />
              {errors.name && (
                <span style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Attending field */}
            <div className="form-group">
              <label className="form-label">Will you attend?</label>
              <div style={{ display: 'flex', gap: '16px' }}>
                <label style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px',
                  background: attending === 'yes' ? 'var(--color-navy-deep)' : 'rgba(28, 47, 87, 0.5)',
                  border: `1px solid ${attending === 'yes' ? 'var(--color-blush)' : 'var(--color-navy)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  <input
                    type="radio"
                    value="yes"
                    {...register('attending')}
                    style={{ display: 'none' }}
                  />
                  <span style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: attending === 'yes' ? 'var(--color-blush-light)' : 'var(--color-dusty-blue)'
                  }}>
                    Joyfully Accepts
                  </span>
                </label>
                <label style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '16px',
                  background: attending === 'no' ? 'var(--color-navy-deep)' : 'rgba(28, 47, 87, 0.5)',
                  border: `1px solid ${attending === 'no' ? 'var(--color-blush)' : 'var(--color-navy)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  <input
                    type="radio"
                    value="no"
                    {...register('attending')}
                    style={{ display: 'none' }}
                  />
                  <span style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: attending === 'no' ? 'var(--color-blush-light)' : 'var(--color-dusty-blue)'
                  }}>
                    Regretfully Declines
                  </span>
                </label>
              </div>
            </div>

            {/* Number of guests */}
            {attending === 'yes' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="form-group"
              >
                <label className="form-label" htmlFor="guests">Number of Guests</label>
                <select
                  id="guests"
                  className="form-select"
                  {...register('guests', { required: attending === 'yes' })}
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                </select>
              </motion.div>
            )}

            {/* Message field */}
            <div className="form-group">
              <label className="form-label" htmlFor="message">Optional Message</label>
              <textarea
                id="message"
                className="form-textarea"
                rows={3}
                placeholder="Send wishes or special requests..."
                {...register('message')}
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
              style={{
                width: '100%',
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? 'Sending...' : 'Submit RSVP'}
            </button>

            {submitStatus === 'error' && (
              <p style={{
                color: '#ff6b6b',
                fontSize: '14px',
                textAlign: 'center',
                marginTop: '16px'
              }}>
                Something went wrong. Please try again.
              </p>
            )}
          </motion.form>
        )}
      </div>
    </section>
  );
}