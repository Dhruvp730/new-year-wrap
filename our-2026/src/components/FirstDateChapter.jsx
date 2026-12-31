import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Heart, ZoomIn } from 'lucide-react';

export default function FirstDateChapter({ content, onOpenLightbox }) {
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <section id="first-date" className="section-block">
      <div className="container">
        <div className="month-grid">
          <motion.div
            className="month-media"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <div style={{ maxWidth: '420px', margin: '0 auto', position: 'relative' }}>
              <div className="polaroid-tape" />
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    [{ src: content.photo, caption: content.location, label: content.label }],
                    0
                  )
                }
                aria-label="Enlarge first date photo"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  width: '100%',
                  cursor: 'zoom-in',
                  display: 'block',
                }}
              >
                <div className="polaroid-frame" style={{ transform: 'rotate(-1.8deg)' }}>
                  <img
                    src={content.photo}
                    alt={`Our first date at ${content.location}`}
                    loading="lazy"
                    style={{ aspectRatio: '3 / 4', objectFit: 'cover' }}
                  />
                  <div className="polaroid-frame-caption">{content.location}</div>
                </div>
              </button>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  marginTop: '1rem',
                  fontSize: '0.78rem',
                  color: 'var(--text-subtle)',
                }}
              >
                <ZoomIn size={13} />
                <span>Tap photo to view full size</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="month-copy"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="eyebrow" style={{ marginBottom: '0.9rem' }}>
              <MapPin size={13} />
              <span>{content.label} · {content.location}</span>
            </div>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
                fontWeight: 400,
                lineHeight: 1.1,
                marginBottom: '0.85rem',
              }}
            >
              {content.title}
            </h2>

            <p
              className="font-hand"
              style={{ fontSize: '1.5rem', color: 'var(--accent)', marginBottom: '1.4rem' }}
            >
              {content.subtitle}
            </p>

            <div
              style={{
                color: 'var(--text-muted)',
                fontSize: '1rem',
                lineHeight: 1.8,
                whiteSpace: 'pre-line',
                marginBottom: '1.75rem',
              }}
            >
              {content.message}
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setNoteOpen((prev) => !prev)}
            >
              <Heart size={15} style={{ color: 'var(--accent)' }} fill={noteOpen ? 'currentColor' : 'none'} />
              <span>{noteOpen ? 'Hide note' : 'Read small note'}</span>
            </button>

            <AnimatePresence>
              {noteOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -6, height: 0 }}
                  transition={{ duration: 0.35 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div
                    className="glass-card"
                    style={{
                      marginTop: '1rem',
                      padding: '1.15rem 1.35rem',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <p className="font-hand" style={{ fontSize: '1.45rem', color: 'var(--gold)', lineHeight: 1.35 }}>
                      “{content.hiddenNote}”
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
