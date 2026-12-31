import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Video } from 'lucide-react';

export default function WrappedSection({ content, onOpenLightbox }) {
  const [filter, setFilter] = useState('all');

  const visiblePhotos = content.collagePhotos.filter((item) => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  return (
    <section id="wrapped" className="section-block">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '2.75rem' }}
        >
          <div className="eyebrow" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={13} />
            <span>2026 recap</span>
          </div>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', fontWeight: 400, marginBottom: '0.5rem' }}
          >
            {content.title}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>{content.subtitle}</p>
        </motion.div>

        {/* Stats Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
            marginBottom: '2.75rem',
          }}
        >
          {content.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-card"
              style={{ padding: '1.5rem 1.25rem', textAlign: 'center' }}
            >
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                  fontWeight: 500,
                  color: 'var(--gold)',
                  lineHeight: 1.05,
                  marginBottom: '0.4rem',
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.2rem' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>{stat.detail}</div>
            </motion.div>
          ))}
        </div>

        {/* Filter Pills */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            flexWrap: 'wrap',
            marginBottom: '1.75rem',
          }}
        >
          {[
            { id: 'all', label: 'All frames (16)' },
            { id: 'photo', label: 'Photos (12)' },
            { id: 'videocall', label: 'Video calls (4)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`btn ${filter === tab.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.5rem 1.15rem', fontSize: '0.84rem' }}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Unified 2026 Gallery */}
        <div className="collage-grid">
          {visiblePhotos.map((item, idx) => (
            <motion.button
              key={item.src}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: idx * 0.025 }}
              className="collage-tile"
              onClick={() =>
                onOpenLightbox(
                  visiblePhotos.map((p) => ({
                    ...p,
                    caption: p.label,
                    isVideoCall: p.type === 'videocall',
                  })),
                  idx
                )
              }
              aria-label={`View ${item.label}`}
            >
              {item.type === 'videocall' ? (
                <>
                  <img src={item.src} alt="" aria-hidden="true" className="collage-tile-bg" />
                  <img src={item.src} alt={item.label} loading="lazy" className="collage-tile-contain" />
                </>
              ) : (
                <img src={item.src} alt={item.label} loading="lazy" />
              )}
              <div className="collage-tile-label">
                <span>{item.label}</span>
                {item.type === 'videocall' && <Video size={12} />}
              </div>
            </motion.button>
          ))}
        </div>

        <p
          className="font-hand"
          style={{
            textAlign: 'center',
            fontSize: 'clamp(1.7rem, 3.8vw, 2.3rem)',
            color: 'var(--gold)',
            marginTop: '2.75rem',
          }}
        >
          “{content.finalMessage}”
        </p>
      </div>
    </section>
  );
}
