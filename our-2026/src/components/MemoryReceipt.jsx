import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles, Heart, RotateCcw } from 'lucide-react';

function BarcodeSVG() {
  const bars = useMemo(() => {
    // Deterministic crisp receipt barcode pattern
    const widths = [
      2, 1, 3, 1, 2, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2,
      1, 1, 3, 1, 2, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 1, 3, 1, 2,
      2, 1, 3, 1, 2, 1, 1, 2, 3, 1,
    ];
    let x = 0;
    return widths.map((w, i) => {
      const bar = { x, w, draw: i % 2 === 0 };
      x += w + (i % 3 === 0 ? 1 : 0);
      return bar;
    });
  }, []);

  const totalWidth = bars.length > 0 ? bars[bars.length - 1].x + bars[bars.length - 1].w : 180;

  return (
    <svg
      viewBox={`0 0 ${totalWidth} 44`}
      width="100%"
      height="44"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ maxWidth: '290px', margin: '0 auto', display: 'block', opacity: 0.72 }}
    >
      {bars
        .filter((b) => b.draw)
        .map((b, idx) => (
          <rect key={idx} x={b.x} y={0} width={b.w} height={44} fill="#3d3532" />
        ))}
    </svg>
  );
}

export default function MemoryReceipt({ content, onOpenLightbox }) {
  const [stamped, setStamped] = useState(false);
  const [burst, setBurst] = useState([]);

  const handleStamp = () => {
    if (stamped) return;
    setStamped(true);
    const id = Date.now();
    const parts = Array.from({ length: 16 }, (_, i) => {
      const angle = (i * 22.5) * (Math.PI / 180);
      const dist = 55 + (i % 4) * 26;
      return {
        id: `${id}-${i}`,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 14,
        rot: Math.random() * 260 - 130,
        color: i % 2 === 0 ? 'var(--accent)' : 'var(--gold)',
      };
    });
    setBurst(parts);
    setTimeout(() => setBurst([]), 1200);
  };

  return (
    <section id="memory-receipt" className="section-block">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <div className="eyebrow" style={{ marginBottom: '0.65rem' }}>
            <Sparkles size={13} />
            <span>The bill</span>
          </div>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(1.9rem, 4.4vw, 2.9rem)', fontWeight: 400, marginBottom: '0.45rem' }}
          >
            {content.heading}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem' }}>
            {content.subheading}
          </p>
        </motion.div>

        <div className="receipt-stage">
          {/* Mini polaroid accents on desktop */}
          {content.miniPhotos && (
            <div className="receipt-polaroids desktop-only">
              {content.miniPhotos.map((p, i) => (
                <motion.button
                  key={p.src}
                  type="button"
                  initial={{ opacity: 0, y: 24, rotate: p.rotate }}
                  whileInView={{ opacity: 1, y: 0, rotate: p.rotate }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  whileHover={{ scale: 1.07, rotate: 0, zIndex: 10 }}
                  onClick={() =>
                    onOpenLightbox(
                      content.miniPhotos.map((mp) => ({ src: mp.src, caption: mp.caption, label: '2026' })),
                      i
                    )
                  }
                  className="mini-polaroid"
                  style={{ cursor: 'zoom-in' }}
                >
                  <img src={p.src} alt={p.caption} loading="lazy" />
                  <span>{p.caption}</span>
                </motion.button>
              ))}
            </div>
          )}

          {/* Thermal Receipt Paper */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -0.8 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="receipt-paper"
          >
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '1.35rem' }}>
              <p
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: 'clamp(1rem, 2.8vw, 1.24rem)',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#7c459c',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
              >
                <span>✦</span>
                <span>{content.title}</span>
                <span>✦</span>
              </p>
              <p
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  color: '#5c524d',
                  marginTop: '0.35rem',
                }}
              >
                {content.subtitle}
              </p>
            </div>

            <div className="receipt-divider" />

            {/* Line Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', margin: '1.25rem 0' }}>
              {content.items.map((row) => (
                <div key={row.label} className="receipt-row">
                  <span className="receipt-label">{row.label}</span>
                  <span className="receipt-dots" aria-hidden="true" />
                  <span className="receipt-value">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="receipt-divider" />

            {/* Total */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                margin: '1.15rem 0 1.35rem',
                fontFamily: '"Space Mono", monospace',
                fontWeight: 700,
                fontSize: '1.05rem',
                color: '#221c1a',
              }}
            >
              <span>TOTAL</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>{content.total}</span>
                <Heart size={15} />
              </span>
            </div>

            {/* Barcode */}
            <BarcodeSVG />

            <p
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: '0.64rem',
                letterSpacing: '0.16em',
                color: '#6e625c',
                textAlign: 'center',
                marginTop: '0.85rem',
              }}
            >
              {content.finePrint}
            </p>

            {/* Stamp area */}
            <div
              style={{
                position: 'relative',
                marginTop: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.6rem',
                minHeight: '78px',
                justifyContent: 'center',
              }}
            >
              <AnimatePresence>
                {burst.map((p) => (
                  <motion.span
                    key={p.id}
                    aria-hidden="true"
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.5, rotate: 0 }}
                    animate={{ opacity: 0, x: p.dx, y: p.dy, scale: 1.15, rotate: p.rot }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.95, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '10px',
                      height: '13px',
                      borderRadius: '50% 50% 50% 0',
                      background: p.color,
                      pointerEvents: 'none',
                      zIndex: 10,
                    }}
                  />
                ))}
              </AnimatePresence>

              {!stamped ? (
                <motion.button
                  type="button"
                  onClick={handleStamp}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.92 }}
                  style={{
                    fontFamily: '"Space Mono", monospace',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    padding: '0.82rem 1.7rem',
                    borderRadius: '10px',
                    border: '2px dashed #9a3f56',
                    background: 'rgba(154, 63, 86, 0.08)',
                    color: '#7e2f44',
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                  }}
                >
                  Tap to stamp &amp; agree
                </motion.button>
              ) : (
                <>
                  <motion.div
                    initial={{ scale: 2.3, opacity: 0, rotate: -26 }}
                    animate={{ scale: 1, opacity: 0.92, rotate: -10 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                    className="receipt-stamp"
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.3rem',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        letterSpacing: '0.14em',
                      }}
                    >
                      <Check size={16} strokeWidth={3} />
                      <span>{content.stampTitle}</span>
                    </div>
                    <div style={{ fontSize: '0.68rem', letterSpacing: '0.18em', marginTop: '0.12rem' }}>
                      {content.stampSub}
                    </div>
                  </motion.div>

                  <button
                    type="button"
                    onClick={() => setStamped(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#7b6e68',
                      fontSize: '0.72rem',
                      fontFamily: '"Space Mono", monospace',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      marginTop: '0.35rem',
                    }}
                  >
                    <RotateCcw size={11} />
                    <span>Stamp again</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

