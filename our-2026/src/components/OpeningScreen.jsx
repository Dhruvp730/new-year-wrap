import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Heart, Mail, Sparkles } from 'lucide-react';

export default function OpeningScreen({ content, names, onBegin }) {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <section
      id="opening"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '4.5rem 0 2.5rem',
        position: 'relative',
      }}
    >
      <div className="container-narrow" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="eyebrow"
          style={{ marginBottom: '1.25rem' }}
        >
          <Sparkles size={13} />
          <span>{content.eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="font-display"
          style={{
            fontSize: 'clamp(3rem, 9vw, 5.8rem)',
            fontWeight: 400,
            lineHeight: 1.02,
            marginBottom: '1.25rem',
          }}
        >
          {content.greeting}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          style={{
            fontSize: 'clamp(1.02rem, 2.2vw, 1.2rem)',
            color: 'var(--text-muted)',
            maxWidth: '540px',
            margin: '0 auto 0.9rem',
          }}
        >
          {content.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.36 }}
          className="font-hand"
          style={{
            fontSize: 'clamp(1.45rem, 3.2vw, 1.85rem)',
            color: 'var(--accent)',
            marginBottom: '1.75rem',
          }}
        >
          {content.tagline}
        </motion.p>

        <AnimatePresence mode="wait">
          {!letterOpen ? (
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -12 }}
              transition={{ duration: 0.45 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.4rem' }}
            >
              <motion.button
                type="button"
                onClick={() => setLetterOpen(true)}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  maxWidth: '370px',
                  aspectRatio: '16 / 10',
                  borderRadius: '18px',
                  border: '1px solid var(--border-strong)',
                  background: 'linear-gradient(145deg, var(--accent-strong), #571f31)',
                  boxShadow: '0 26px 70px rgba(0, 0, 0, 0.38)',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1.75rem',
                  color: '#fffaf6',
                }}
              >
                {/* Envelope flap lines */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '58%',
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.14), rgba(0,0,0,0.08))',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    borderBottom: '1px solid rgba(228,193,141,0.35)',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 30%, #f0d7a7, #b98948)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 22px rgba(0,0,0,0.32)',
                    marginBottom: '0.85rem',
                    color: '#3a1822',
                  }}
                >
                  <Heart size={22} fill="currentColor" />
                </div>
                <span className="font-hand" style={{ position: 'relative', zIndex: 2, fontSize: '1.65rem' }}>
                  For {names.her}
                </span>
                <span
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    fontSize: '0.74rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    opacity: 0.78,
                    marginTop: '0.2rem',
                  }}
                >
                  Tap to open
                </span>
              </motion.button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setLetterOpen(true)}
              >
                <Mail size={16} />
                <span>{content.buttonLabel}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: '580px', margin: '0 auto' }}
            >
              <div className="letter-paper" style={{ textAlign: 'left', padding: 'clamp(1.4rem, 3.5vw, 2.1rem) clamp(1.5rem, 4vw, 2.5rem)' }}>
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                  }}
                >
                  {content.letterContent.split('\n\n').map((para, i) => (
                    <p
                      key={i}
                      style={{
                        fontFamily: i === 0 ? 'var(--font-display)' : 'var(--font-body)',
                        fontSize: i === 0 ? '1.35rem' : '0.98rem',
                        fontWeight: i === 0 ? 500 : 400,
                        lineHeight: 1.78,
                        color: 'var(--paper-ink)',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <button type="button" className="btn btn-primary" onClick={onBegin}>
                  <span>Next: First Date</span>
                  <ArrowDown size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setLetterOpen(false)}
                >
                  Close note
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
