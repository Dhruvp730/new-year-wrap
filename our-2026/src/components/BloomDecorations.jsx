import { useState, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

function FlowerSVG({ size = 56, petalColor = 'var(--accent)', centerColor = 'var(--gold)', variant = 'rose' }) {
  if (variant === 'daisy') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse
            key={angle}
            cx="40"
            cy="19"
            rx="7"
            ry="15"
            transform={`rotate(${angle} 40 40)`}
            fill={petalColor}
            fillOpacity="0.22"
            stroke={petalColor}
            strokeWidth="1.2"
          />
        ))}
        <circle cx="40" cy="40" r="8" fill={centerColor} fillOpacity="0.85" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path
          key={angle}
          d="M40 40 C30 28, 30 10, 40 8 C50 10, 50 28, 40 40 Z"
          transform={`rotate(${angle} 40 40)`}
          fill={petalColor}
          fillOpacity="0.2"
          stroke={petalColor}
          strokeWidth="1.2"
        />
      ))}
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <path
          key={angle}
          d="M40 40 C34 31, 34 19, 40 16 C46 19, 46 31, 40 40 Z"
          transform={`rotate(${angle} 40 40)`}
          fill={centerColor}
          fillOpacity="0.2"
          stroke={centerColor}
          strokeWidth="1"
        />
      ))}
      <circle cx="40" cy="40" r="5.5" fill={centerColor} fillOpacity="0.9" />
    </svg>
  );
}

function InteractiveFlower({ style, size, variant, rotateRange, yRange, scaleRange, scrollYProgress }) {
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);
  const [bursts, setBursts] = useState([]);
  const [bloomCount, setBloomCount] = useState(0);

  const handlePop = useCallback(() => {
    const id = Date.now() + Math.random();
    const petals = Array.from({ length: 6 }, (_, i) => {
      const ang = (i * 60 + Math.random() * 20) * (Math.PI / 180);
      const dist = 28 + Math.random() * 26;
      return {
        id: `${id}-${i}`,
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist - 10,
        rot: Math.random() * 220 - 110,
        color: i % 2 === 0 ? 'var(--accent)' : 'var(--gold)',
      };
    });
    setBursts((prev) => [...prev, { id, petals }]);
    setBloomCount((c) => c + 1);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 950);
  }, []);

  return (
    <motion.div
      style={{
        position: 'fixed',
        ...style,
        rotate,
        y,
        scale,
        zIndex: 30,
        pointerEvents: 'auto',
      }}
    >
      <motion.button
        type="button"
        onClick={handlePop}
        aria-label="Tap flower to pop petals"
        whileHover={{ scale: 1.18 }}
        whileTap={{ scale: 0.88 }}
        animate={{ rotate: bloomCount * 28 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          position: 'relative',
          display: 'block',
          filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.18))',
        }}
      >
        <FlowerSVG size={size} variant={variant} />
      </motion.button>

      <AnimatePresence>
        {bursts.map((burst) =>
          burst.petals.map((p) => (
            <motion.span
              key={p.id}
              aria-hidden="true"
              initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.6, rotate: 0 }}
              animate={{ opacity: 0, x: p.dx, y: p.dy, scale: 1.1, rotate: p.rot }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '10px',
                height: '14px',
                marginLeft: '-5px',
                marginTop: '-7px',
                borderRadius: '50% 50% 50% 0',
                background: p.color,
                pointerEvents: 'none',
              }}
            />
          ))
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ScrollFlowerDivider() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.85rem',
        padding: '0.75rem 0',
        opacity: 0.72,
      }}
      aria-hidden="true"
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{
          height: '1px',
          width: 'clamp(44px, 12vw, 110px)',
          background: 'linear-gradient(90deg, transparent, var(--border-strong))',
          transformOrigin: 'right',
        }}
      />
      <motion.span
        initial={{ rotate: -40, scale: 0.6 }}
        whileInView={{ rotate: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ display: 'inline-flex' }}
      >
        <FlowerSVG size={30} variant="daisy" />
      </motion.span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{
          height: '1px',
          width: 'clamp(44px, 12vw, 110px)',
          background: 'linear-gradient(90deg, var(--border-strong), transparent)',
          transformOrigin: 'left',
        }}
      />
    </motion.div>
  );
}

export default function BloomDecorations() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="bloom-margin-layer desktop-only" aria-hidden="false">
      <InteractiveFlower
        scrollYProgress={scrollYProgress}
        style={{ top: '18%', left: '1.8vw' }}
        size={52}
        variant="rose"
        rotateRange={[0, 140]}
        yRange={[0, 60]}
        scaleRange={[0.82, 1.08]}
      />
      <InteractiveFlower
        scrollYProgress={scrollYProgress}
        style={{ top: '42%', right: '1.9vw' }}
        size={46}
        variant="daisy"
        rotateRange={[0, -160]}
        yRange={[20, -50]}
        scaleRange={[0.78, 1.1]}
      />
      <InteractiveFlower
        scrollYProgress={scrollYProgress}
        style={{ top: '70%', left: '2.2vw' }}
        size={42}
        variant="daisy"
        rotateRange={[20, 200]}
        yRange={[10, -60]}
        scaleRange={[0.75, 1.05]}
      />
      <InteractiveFlower
        scrollYProgress={scrollYProgress}
        style={{ top: '78%', right: '2.4vw' }}
        size={56}
        variant="rose"
        rotateRange={[-15, -180]}
        yRange={[0, -45]}
        scaleRange={[0.8, 1.12]}
      />
    </div>
  );
}

