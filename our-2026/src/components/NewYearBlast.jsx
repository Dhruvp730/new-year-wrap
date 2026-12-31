import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Music } from 'lucide-react';

const COLORS = ['#d98296', '#e4c18d', '#f4c6d0', '#fff3e2', '#b6536b', '#d8b4fe'];

export default function NewYearBlast({ visible, onEnter, names }) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => {
        const fromLeft = i % 2 === 0;
        const angle = fromLeft
          ? -15 - (i * 11) % 62
          : -105 - (i * 13) % 60;
        const rad = (angle * Math.PI) / 180;
        const dist = 160 + ((i * 53) % 340);
        return {
          id: i,
          startX: fromLeft ? '8%' : '92%',
          dx: Math.cos(rad) * dist,
          dy: Math.sin(rad) * dist + 140,
          rot: (i % 2 === 0 ? 1 : -1) * (220 + ((i * 41) % 320)),
          w: i % 3 === 0 ? 11 : 8,
          h: i % 3 === 0 ? 11 : 16,
          radius: i % 4 === 0 ? '999px' : i % 3 === 0 ? '50% 50% 50% 0' : '2px',
          color: COLORS[i % COLORS.length],
          delay: (i % 10) * 0.045,
        };
      }),
    []
  );

  const floaters = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 7.8) % 84)}%`,
        top: `${10 + ((i * 13) % 78)}%`,
        delay: (i * 0.22) % 1.4,
        size: 14 + (i % 3) * 6,
      })),
    []
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="new-year-blast"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            background:
              'radial-gradient(60% 55% at 20% 15%, rgba(182, 83, 107, 0.32), transparent 65%), radial-gradient(50% 45% at 85% 25%, rgba(228, 193, 141, 0.22), transparent 60%), #120c11',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            overflow: 'hidden',
            textAlign: 'center',
            color: '#f6efe8',
          }}
        >
          {/* Side confetti cannons */}
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {confetti.map((c) => (
              <motion.span
                key={c.id}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: c.dx,
                  y: [0, c.dy - 140, c.dy + 190],
                  scale: [0.4, 1.15, 0.9],
                  rotate: c.rot,
                }}
                transition={{
                  duration: 2.3,
                  delay: c.delay,
                  ease: [0.2, 0.8, 0.4, 1],
                  repeat: Infinity,
                  repeatDelay: 1.8,
                }}
                style={{
                  position: 'absolute',
                  left: c.startX,
                  bottom: '22%',
                  width: `${c.w}px`,
                  height: `${c.h}px`,
                  borderRadius: c.radius,
                  background: c.color,
                  display: 'block',
                }}
              />
            ))}

            {floaters.map((f) => (
              <motion.span
                key={f.id}
                animate={{
                  y: [0, -14, 0],
                  opacity: [0.28, 0.75, 0.28],
                  scale: [0.9, 1.1, 0.9],
                }}
                transition={{
                  duration: 2.6 + (f.id % 3) * 0.6,
                  delay: f.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  position: 'absolute',
                  left: f.left,
                  top: f.top,
                  color: f.id % 2 === 0 ? '#e4c18d' : '#d98296',
                  display: 'inline-flex',
                }}
              >
                {f.id % 2 === 0 ? <Sparkles size={f.size} /> : <Heart size={f.size - 2} fill="currentColor" />}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.86, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 190, damping: 18, delay: 0.12 }}
            style={{ position: 'relative', zIndex: 2, maxWidth: '560px' }}
          >
            <motion.div
              animate={{ scale: [1, 1.12, 1], rotate: [0, -6, 6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '68px',
                height: '68px',
                borderRadius: '22px',
                background: 'linear-gradient(145deg, rgba(228,193,141,0.22), rgba(217,130,150,0.22))',
                border: '1px solid rgba(228,193,141,0.4)',
                marginBottom: '1.25rem',
                color: '#e4c18d',
              }}
            >
              <Sparkles size={30} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#e4c18d',
                fontWeight: 600,
                marginBottom: '0.75rem',
              }}
            >
              For {names.her}, from {names.me}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.6 }}
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 9.5vw, 5.2rem)',
                fontWeight: 500,
                lineHeight: 1.02,
                marginBottom: '0.45rem',
              }}
            >
              Happy New Year!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 220, damping: 16 }}
              className="font-hand"
              style={{
                fontSize: 'clamp(2.2rem, 6vw, 3.2rem)',
                color: '#d98296',
                lineHeight: 1.1,
                marginBottom: '1.2rem',
              }}
            >
              Hello 2027
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62 }}
              style={{
                color: 'rgba(246, 239, 232, 0.78)',
                fontSize: '1rem',
                lineHeight: 1.65,
                maxWidth: '400px',
                margin: '0 auto 2rem',
              }}
            >
              I put our 2026 together for you — photos, video calls, and a few small notes.
            </motion.p>

            <motion.button
              type="button"
              onClick={onEnter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.74 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="btn btn-primary"
              style={{ padding: '1rem 2rem', fontSize: '1rem' }}
            >
              <Heart size={16} fill="currentColor" />
              <span>Open our 2026</span>
            </motion.button>

            <p
              style={{
                marginTop: '0.9rem',
                fontSize: '0.76rem',
                color: 'rgba(246,239,232,0.52)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              <Music size={12} />
              <span>Turns on soft background music</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

