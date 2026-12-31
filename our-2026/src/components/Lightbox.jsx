import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Video } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onChange }) {
  const isOpen = index !== null && items && items[index];
  const current = isOpen ? items[index] : null;
  const hasMultiple = items && items.length > 1;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (hasMultiple && e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, index, items, hasMultiple, onClose, onChange]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 250,
            background: 'rgba(10, 7, 10, 0.92)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(1rem, 4vw, 2.5rem)',
          }}
        >
          <button
            type="button"
            className="icon-btn"
            aria-label="Close viewer"
            onClick={onClose}
            style={{
              position: 'fixed',
              top: '1.25rem',
              right: '1.25rem',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#f6efe8',
              width: '44px',
              height: '44px',
            }}
          >
            <X size={20} />
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                className="icon-btn"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index - 1 + items.length) % items.length);
                }}
                style={{
                  position: 'fixed',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#f6efe8',
                  width: '44px',
                  height: '44px',
                }}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index + 1) % items.length);
                }}
                style={{
                  position: 'fixed',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#f6efe8',
                  width: '44px',
                  height: '44px',
                }}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '900px',
              maxHeight: '86vh',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <img
              src={current.src}
              alt={current.caption || current.label || '2026 memory'}
              style={{
                maxHeight: '72vh',
                maxWidth: '100%',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: '14px',
                boxShadow: '0 30px 90px rgba(0,0,0,0.65)',
              }}
            />

            <div style={{ textAlign: 'center', maxWidth: '520px', color: '#f6efe8' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.78rem',
                  color: '#e4c18d',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '0.2rem',
                }}
              >
                {current.type === 'videocall' || current.isVideoCall ? (
                  <>
                    <Video size={13} />
                    <span>Video call snapshot</span>
                  </>
                ) : (
                  current.label && <span>{current.label}</span>
                )}
              </div>
              {(current.caption || current.note) && (
                <p
                  className="font-hand"
                  style={{ fontSize: '1.4rem', lineHeight: 1.3, color: '#f6efe8' }}
                >
                  {current.caption || current.note}
                </p>
              )}
              {hasMultiple && (
                <p style={{ fontSize: '0.78rem', color: 'rgba(246,239,232,0.55)', marginTop: '0.3rem' }}>
                  {index + 1} / {items.length}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

