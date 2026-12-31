import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen } from 'lucide-react';

export default function SecretNotesSection({ notes }) {
  const [openId, setOpenId] = useState(null);

  return (
    <section id="open-when" className="section-block">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <div className="eyebrow" style={{ marginBottom: '0.7rem' }}>
            <Mail size={13} />
            <span>Little notes</span>
          </div>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', fontWeight: 400, marginBottom: '0.45rem' }}
          >
            Open these anytime
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Tap any note whenever you feel like reading one.
          </p>
        </motion.div>

        <div className="secret-grid">
          {notes.map((env) => {
            const isOpen = openId === env.id;
            return (
              <motion.div
                key={env.id}
                layout
                className="glass-card"
                style={{
                  overflow: 'hidden',
                  borderColor: isOpen ? 'var(--border-strong)' : 'var(--border)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : env.id)}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    padding: '1.35rem 1.4rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    cursor: 'pointer',
                    color: 'var(--text)',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: isOpen ? 'var(--accent-strong)' : 'var(--accent-soft)',
                        color: isOpen ? '#fffaf6' : 'var(--accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {isOpen ? <MailOpen size={18} /> : <Mail size={18} />}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{env.title}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-subtle)' }}>
                        {isOpen ? 'Tap to fold' : 'Tap to open'}
                      </div>
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          padding: '0 1.4rem 1.4rem',
                          borderTop: '1px solid var(--border)',
                          paddingTop: '1rem',
                        }}
                      >
                        <p
                          className="font-hand"
                          style={{ fontSize: '1.42rem', lineHeight: 1.35, color: 'var(--gold)' }}
                        >
                          {env.message}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

