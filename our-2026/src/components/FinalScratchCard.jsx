import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Heart } from 'lucide-react';

function CornerFlower({ position, show, delay = 0 }) {
  const posStyle =
    position === 'tl'
      ? { top: '-18px', left: '-18px' }
      : position === 'tr'
      ? { top: '-18px', right: '-18px' }
      : position === 'bl'
      ? { bottom: '-18px', left: '-18px' }
      : { bottom: '-18px', right: '-18px' };

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scale: 0, rotate: -45, opacity: 0 }}
      animate={
        show
          ? { scale: 1, rotate: 0, opacity: 1 }
          : { scale: 0, rotate: -45, opacity: 0 }
      }
      transition={{ type: 'spring', stiffness: 220, damping: 16, delay }}
      style={{
        position: 'absolute',
        ...posStyle,
        zIndex: 5,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.2))',
      }}
    >
      <svg width="46" height="46" viewBox="0 0 80 80" fill="none">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path
            key={angle}
            d="M40 40 C30 28, 30 10, 40 8 C50 10, 50 28, 40 40 Z"
            transform={`rotate(${angle} 40 40)`}
            fill="var(--accent)"
            fillOpacity="0.88"
            stroke="#fffaf6"
            strokeWidth="1.2"
          />
        ))}
        <circle cx="40" cy="40" r="8" fill="var(--gold)" />
      </svg>
    </motion.div>
  );
}

export default function FinalScratchCard({ content }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [hugCount, setHugCount] = useState(0);
  const [petals, setPetals] = useState([]);

  const triggerPetals = useCallback(() => {
    const id = Date.now() + Math.random();
    const list = Array.from({ length: 18 }, (_, i) => ({
      id: `${id}-${i}`,
      left: 10 + Math.random() * 80,
      dx: (Math.random() - 0.5) * 140,
      dy: -(70 + Math.random() * 140),
      rot: Math.random() * 360 - 180,
      delay: Math.random() * 0.25,
      size: 9 + Math.random() * 7,
      color: i % 3 === 0 ? 'var(--gold)' : i % 2 === 0 ? 'var(--accent)' : '#f2c1cd',
    }));
    setPetals((prev) => [...prev, ...list]);
    setTimeout(() => {
      const ids = new Set(list.map((p) => p.id));
      setPetals((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1700);
  }, []);

  const revealCard = useCallback(() => {
    setRevealed((prev) => {
      if (!prev) triggerPetals();
      return true;
    });
  }, [triggerPetals]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const paint = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = rect.width;
      canvas.height = rect.height;

      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, '#c89d66');
      grad.addColorStop(0.5, '#ebd1a0');
      grad.addColorStop(1, '#b68649');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle foil shimmer dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      for (let i = 0; i < 95; i++) {
        const x = (i * 53) % canvas.width;
        const y = (i * 37) % canvas.height;
        ctx.fillRect(x, y, 2, 2);
      }

      ctx.fillStyle = '#3b2416';
      ctx.font = '600 20px "Fraunces", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(content.prompt, canvas.width / 2, canvas.height / 2 - 10);

      ctx.fillStyle = 'rgba(59, 36, 22, 0.72)';
      ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Drag your finger or mouse across', canvas.width / 2, canvas.height / 2 + 18);
    };

    paint();
    window.addEventListener('resize', paint);
    return () => window.removeEventListener('resize', paint);
  }, [content.prompt, resetKey]);

  const scratchAt = (e) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    const x = point.clientX - rect.left;
    const y = point.clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] < 128) cleared++;
    }
    if (total > 0 && cleared / total > 0.36) {
      revealCard();
    }
  };

  const handleReset = () => {
    setRevealed(false);
    setResetKey((k) => k + 1);
  };

  const handleHug = () => {
    setHugCount((c) => c + 1);
    triggerPetals();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65 }}
      style={{ marginTop: '3.75rem', textAlign: 'center', position: 'relative' }}
    >
      <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
        <Sparkles size={13} />
        <span>{content.title}</span>
      </div>

      <div style={{ position: 'relative', maxWidth: '460px', margin: '0 auto' }}>
        {/* Blooming corner flowers on reveal */}
        <CornerFlower position="tl" show={revealed} delay={0.05} />
        <CornerFlower position="tr" show={revealed} delay={0.12} />
        <CornerFlower position="bl" show={revealed} delay={0.18} />
        <CornerFlower position="br" show={revealed} delay={0.24} />

        {/* Petal burst particles */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 8,
            overflow: 'visible',
          }}
        >
          <AnimatePresence>
            {petals.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                animate={{
                  opacity: [1, 1, 0],
                  x: p.dx,
                  y: p.dy,
                  scale: [0.4, 1.15, 0.9],
                  rotate: p.rot,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.35, delay: p.delay, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  left: `${p.left}%`,
                  top: '50%',
                  width: `${p.size}px`,
                  height: `${p.size * 1.3}px`,
                  borderRadius: '50% 50% 50% 0',
                  background: p.color,
                  display: 'block',
                }}
              />
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          className="scratch-box"
          animate={revealed ? { scale: [1, 1.03, 1] } : { scale: 1 }}
          transition={{ duration: 0.45 }}
          style={{ maxWidth: '460px', height: '215px' }}
        >
          <div className="scratch-under">
            <motion.p
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0.85, y: 4 }}
              transition={{ duration: 0.4 }}
              className="font-display"
              style={{
                fontSize: 'clamp(1.15rem, 3vw, 1.38rem)',
                fontWeight: 500,
                lineHeight: 1.45,
                color: 'var(--paper-ink)',
              }}
            >
              {content.hiddenMessage}
            </motion.p>
            <span className="font-hand" style={{ fontSize: '1.55rem', color: 'var(--accent-strong)' }}>
              {content.signature}
            </span>
          </div>

          <canvas
            key={resetKey}
            ref={canvasRef}
            className={`scratch-overlay-canvas ${revealed ? 'is-done' : ''}`}
            onMouseDown={(e) => {
              drawingRef.current = true;
              scratchAt(e);
            }}
            onMouseMove={(e) => {
              if (drawingRef.current) scratchAt(e);
            }}
            onMouseUp={() => {
              drawingRef.current = false;
            }}
            onMouseLeave={() => {
              drawingRef.current = false;
            }}
            onTouchStart={(e) => {
              drawingRef.current = true;
              scratchAt(e);
            }}
            onTouchMove={(e) => {
              if (drawingRef.current) scratchAt(e);
            }}
            onTouchEnd={() => {
              drawingRef.current = false;
            }}
          />
        </motion.div>
      </div>

      <div
        style={{
          marginTop: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.6rem',
          flexWrap: 'wrap',
        }}
      >
        {!revealed ? (
          <button
            type="button"
            className="btn btn-ghost"
            style={{ fontSize: '0.84rem' }}
            onClick={revealCard}
          >
            Just show it
          </button>
        ) : (
          <>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '0.58rem 1.25rem', fontSize: '0.86rem' }}
              onClick={handleHug}
            >
              <Heart size={15} fill="currentColor" />
              <span>
                {hugCount === 0
                  ? 'More flowers'
                  : hugCount === 1
                  ? '1 hug sent'
                  : `${hugCount} hugs sent`}
              </span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.58rem 1.1rem', fontSize: '0.84rem' }}
              onClick={handleReset}
            >
              <RotateCcw size={14} />
              <span>Scratch again</span>
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}
