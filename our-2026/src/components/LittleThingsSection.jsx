import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function LittleThingsSection({ content }) {
  const [opened, setOpened] = useState(() => new Set([0]));

  const toggle = (idx) => {
    setOpened((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <section id="little-things" className="section-block">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '2.75rem' }}
        >
          <div className="eyebrow" style={{ marginBottom: '0.75rem' }}>
            <Heart size={13} />
            <span>Little things</span>
          </div>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.1rem)', fontWeight: 400, marginBottom: '0.5rem' }}
          >
            {content.title}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem' }}>
            {content.subtitle} · {opened.size} of {content.items.length} opened
          </p>
        </motion.div>

        <div className="notes-grid">
          {content.items.map((text, idx) => {
            const isOpen = opened.has(idx);
            return (
              <motion.button
                key={idx}
                type="button"
                onClick={() => toggle(idx)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                style={{
                  textAlign: 'left',
                  padding: '1.35rem',
                  minHeight: '165px',
                  borderRadius: '18px',
                  border: `1px solid ${isOpen ? 'var(--paper-edge)' : 'var(--border)'}`,
                  background: isOpen ? 'var(--paper)' : 'var(--surface)',
                  color: isOpen ? 'var(--paper-ink)' : 'var(--text)',
                  boxShadow: isOpen ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.14em',
                      fontWeight: 600,
                      color: isOpen ? 'var(--accent-strong)' : 'var(--gold)',
                    }}
                  >
                    NOTE {String(idx + 1).padStart(2, '0')}
                  </span>
                  <Heart
                    size={15}
                    style={{ color: isOpen ? 'var(--accent-strong)' : 'var(--text-subtle)' }}
                    fill={isOpen ? 'currentColor' : 'none'}
                  />
                </div>

                {isOpen ? (
                  <p style={{ fontSize: '0.94rem', lineHeight: 1.65, fontWeight: 500 }}>{text}</p>
                ) : (
                  <p className="font-hand" style={{ fontSize: '1.45rem', color: 'var(--text-muted)' }}>
                    Tap to read…
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
