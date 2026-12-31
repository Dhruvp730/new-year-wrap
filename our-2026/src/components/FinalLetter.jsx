import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, Heart } from 'lucide-react';
import FinalScratchCard from './FinalScratchCard';

export default function FinalLetter({ content, finalScratch }) {
  const [opened, setOpened] = useState(false);

  return (
    <section id="final-letter" className="section-block" style={{ paddingBottom: '6rem' }}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <div className="eyebrow" style={{ marginBottom: '0.7rem' }}>
            <Feather size={13} />
            <span>Last note</span>
          </div>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 4.6vw, 3.2rem)', fontWeight: 400 }}
          >
            {content.title}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed-final"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <motion.button
                type="button"
                onClick={() => setOpened(true)}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  aspectRatio: '16 / 10',
                  borderRadius: '20px',
                  border: '1px solid var(--border-strong)',
                  background: 'linear-gradient(145deg, var(--accent-strong), #4c1b2b)',
                  boxShadow: 'var(--shadow-lg)',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  color: '#fffaf6',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2rem',
                }}
              >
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
                <span className="font-hand" style={{ position: 'relative', zIndex: 2, fontSize: '1.8rem' }}>
                  {content.envelopeText}
                </span>
                <span
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    fontSize: '0.74rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    opacity: 0.8,
                    marginTop: '0.2rem',
                  }}
                >
                  Tap to open
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="open-final"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55 }}
            >
              <div className="letter-paper">
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.05rem',
                  }}
                >
                  {content.content.split('\n\n').map((para, i) => (
                    <p
                      key={i}
                      style={{
                        fontFamily: i === 0 ? 'var(--font-display)' : 'var(--font-body)',
                        fontSize: i === 0 ? '1.45rem' : '1rem',
                        fontWeight: i === 0 ? 500 : 400,
                        lineHeight: 1.82,
                        color: 'var(--paper-ink)',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
              <div style={{ textAlign: 'center', marginTop: '1.15rem' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setOpened(false)}>
                  Close note
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <FinalScratchCard content={finalScratch} />

        <footer
          style={{
            marginTop: '4.5rem',
            paddingTop: '2rem',
            borderTop: '1px solid var(--border)',
            textAlign: 'center',
            color: 'var(--text-subtle)',
            fontSize: '0.84rem',
          }}
        >
          <p className="font-hand" style={{ fontSize: '1.5rem', color: 'var(--gold)', marginBottom: '0.2rem' }}>
            See you in 2027.
          </p>
          <p>Made by Dhruv for Charul</p>
        </footer>
      </div>
    </section>
  );
}
