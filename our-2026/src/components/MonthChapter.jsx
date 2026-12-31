import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Video,
  RotateCcw,
  Gift,
  Sparkles,
  ZoomIn,
  Layers,
  Film,
  Calendar,
} from 'lucide-react';

function VideoCallShowcase({ month, onOpenLightbox }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = month.photos[activeIdx];
  const hasMultiple = month.photos.length > 1;

  return (
    <div style={{ maxWidth: '410px', margin: '0 auto' }}>
      <div className="videocall-stage">
        <img
          src={current.src}
          alt=""
          aria-hidden="true"
          className="videocall-stage-bg"
        />
        <span className="videocall-badge">
          <Video size={13} />
          <span>Video call · {month.name}</span>
        </span>
        <button
          type="button"
          onClick={() =>
            onOpenLightbox(
              month.photos.map((p) => ({ ...p, label: month.name })),
              activeIdx
            )
          }
          aria-label={`Enlarge ${current.caption}`}
          style={{
            position: 'relative',
            zIndex: 2,
            background: 'none',
            border: 'none',
            padding: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'zoom-in',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.caption}
              loading="lazy"
              className="videocall-stage-img"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            />
          </AnimatePresence>
        </button>
      </div>

      {/* Handwritten attached note */}
      <div className="videocall-note">
        <p
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--paper-muted)',
            marginBottom: '0.25rem',
            fontWeight: 600,
          }}
        >
          Note from this call
        </p>
        <p
          className="font-hand"
          style={{
            fontSize: '1.32rem',
            lineHeight: 1.28,
            color: 'var(--paper-ink)',
          }}
        >
          {current.note}
        </p>
      </div>

      {hasMultiple && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.5rem',
            marginTop: '1rem',
          }}
        >
          {month.photos.map((p, idx) => (
            <button
              key={p.src}
              type="button"
              className={`btn ${idx === activeIdx ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
              onClick={() => setActiveIdx(idx)}
            >
              Call {idx + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PolaroidStack({ month, onOpenLightbox }) {
  const [frontIdx, setFrontIdx] = useState(0);
  const backIdx = (frontIdx + 1) % month.photos.length;

  return (
    <div style={{ maxWidth: '410px', margin: '0 auto' }}>
      <div style={{ position: 'relative', padding: '1rem 1.25rem 0.75rem' }}>
        {/* Back card */}
        <motion.button
          type="button"
          onClick={() => setFrontIdx(backIdx)}
          aria-label="Bring back photo to front"
          style={{
            position: 'absolute',
            top: '26px',
            right: '0',
            width: '78%',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            zIndex: 1,
          }}
          whileHover={{ rotate: 7, scale: 1.02 }}
          animate={{ rotate: 6 }}
          transition={{ duration: 0.35 }}
        >
          <div className="polaroid-frame" style={{ opacity: 0.88 }}>
            <img
              src={month.photos[backIdx].src}
              alt={month.photos[backIdx].caption}
              loading="lazy"
              style={{ aspectRatio: '3 / 4', objectFit: 'cover' }}
            />
            <div className="polaroid-frame-caption">{month.photos[backIdx].caption}</div>
          </div>
        </motion.button>

        {/* Front card */}
        <motion.div
          key={month.photos[frontIdx].src}
          initial={{ opacity: 0.7, x: -12, rotate: -4 }}
          animate={{ opacity: 1, x: 0, rotate: -2 }}
          transition={{ duration: 0.4 }}
          style={{ position: 'relative', zIndex: 2, width: '84%' }}
        >
          <div className="polaroid-tape" />
          <button
            type="button"
            onClick={() =>
              onOpenLightbox(
                month.photos.map((p) => ({ ...p, label: month.name })),
                frontIdx
              )
            }
            style={{
              width: '100%',
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'zoom-in',
              display: 'block',
            }}
          >
            <div className="polaroid-frame">
              <img
                src={month.photos[frontIdx].src}
                alt={month.photos[frontIdx].caption}
                loading="lazy"
                style={{ aspectRatio: '3 / 4', objectFit: 'cover' }}
              />
              <div className="polaroid-frame-caption">{month.photos[frontIdx].caption}</div>
            </div>
          </button>
        </motion.div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ padding: '0.5rem 1.1rem', fontSize: '0.82rem' }}
          onClick={() => setFrontIdx(backIdx)}
        >
          <Layers size={14} />
          <span>Swap photo ({frontIdx + 1}/{month.photos.length})</span>
        </button>
      </div>
    </div>
  );
}

function FlipPolaroid({ month, onOpenLightbox }) {
  const [flipped, setFlipped] = useState(false);
  const photo = month.photos[0];

  return (
    <div style={{ maxWidth: '390px', margin: '0 auto' }}>
      <div
        className="flip-scene"
        onClick={() => setFlipped((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
        aria-label={flipped ? 'Flip polaroid to front' : 'Flip polaroid to read note'}
      >
        <div className={`flip-card ${flipped ? 'is-flipped' : ''}`}>
          <div className="flip-face" style={{ position: 'relative' }}>
            <div className="polaroid-tape" />
            <div className="polaroid-frame" style={{ transform: 'rotate(-1.2deg)' }}>
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                style={{
                  aspectRatio: month.id === 'november' ? '4 / 3' : '3 / 4',
                  objectFit: 'cover',
                }}
              />
              <div className="polaroid-frame-caption">{photo.caption}</div>
            </div>
          </div>

          <div className="flip-face flip-back">
            <Heart size={24} style={{ color: 'var(--accent-strong)', marginBottom: '0.85rem' }} fill="currentColor" />
            <p
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--paper-muted)',
                marginBottom: '0.6rem',
                fontWeight: 600,
              }}
            >
              Back of {month.name}
            </p>
            <p
              className="font-hand"
              style={{
                fontSize: '1.65rem',
                lineHeight: 1.32,
                color: 'var(--paper-ink)',
                maxWidth: '280px',
              }}
            >
              “{month.hiddenNote}”
            </p>
            <span
              style={{
                marginTop: '1.25rem',
                fontSize: '0.78rem',
                color: 'var(--paper-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <RotateCcw size={13} />
              Tap to flip back
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.6rem',
          marginTop: '1.1rem',
        }}
      >
        <button
          type="button"
          className="btn btn-secondary"
          style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
          onClick={() => setFlipped((prev) => !prev)}
        >
          <RotateCcw size={13} />
          <span>{flipped ? 'Show photo' : 'Flip for note'}</span>
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
          onClick={() => onOpenLightbox([{ ...photo, label: month.name }], 0)}
        >
          <ZoomIn size={13} />
          <span>Zoom</span>
        </button>
      </div>
    </div>
  );
}

function FilmStripCard({ month, onOpenLightbox }) {
  const photo = month.photos[0];
  return (
    <div style={{ maxWidth: '410px', margin: '0 auto' }}>
      <div className="film-frame">
        <button
          type="button"
          onClick={() => onOpenLightbox([{ ...photo, label: month.name }], 0)}
          style={{
            width: '100%',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'zoom-in',
            display: 'block',
          }}
        >
          <img
            src={photo.src}
            alt={photo.caption}
            loading="lazy"
            style={{
              width: '100%',
              aspectRatio: '3 / 4',
              objectFit: 'cover',
              borderRadius: '4px',
            }}
          />
        </button>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '0.7rem',
            color: 'rgba(246, 239, 232, 0.72)',
            fontSize: '0.7rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Film size={12} />
            MAY 2026
          </span>
          <span>FRAME 05A</span>
        </div>
      </div>
      <p
        className="font-hand"
        style={{
          textAlign: 'center',
          fontSize: '1.35rem',
          color: 'var(--text-muted)',
          marginTop: '0.7rem',
        }}
      >
        {photo.caption}
      </p>
    </div>
  );
}

function RevealGiftCard({ month, onOpenLightbox }) {
  const [opened, setOpened] = useState(false);
  const photo = month.photos[0];

  return (
    <div style={{ maxWidth: '390px', margin: '0 auto' }}>
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="wrapped"
            type="button"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setOpened(true)}
            style={{
              width: '100%',
              aspectRatio: '3 / 4',
              borderRadius: '22px',
              border: '1px solid var(--border-strong)',
              background:
                'linear-gradient(155deg, var(--accent-strong) 0%, #3d1826 100%)',
              boxShadow: 'var(--shadow-lg)',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
              color: '#fffaf6',
            }}
          >
            {/* Cross ribbon */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '50%',
                width: '18px',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(90deg, rgba(228,193,141,0.22), rgba(228,193,141,0.55), rgba(228,193,141,0.22))',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '50%',
                height: '18px',
                transform: 'translateY(-50%)',
                background: 'linear-gradient(180deg, rgba(228,193,141,0.22), rgba(228,193,141,0.55), rgba(228,193,141,0.22))',
              }}
            />
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '1.2rem 1.5rem',
                borderRadius: '18px',
                background: 'rgba(18, 12, 17, 0.72)',
                border: '1px solid rgba(228,193,141,0.4)',
                backdropFilter: 'blur(10px)',
                textAlign: 'center',
              }}
            >
              <Gift size={26} style={{ color: '#e4c18d', margin: '0 auto 0.5rem' }} />
              <p className="font-hand" style={{ fontSize: '1.6rem', color: '#fffaf6' }}>
                {month.revealPrompt}
              </p>
              <p style={{ fontSize: '0.75rem', opacity: 0.75, marginTop: '0.2rem' }}>
                Tap to open
              </p>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="unwrapped"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{ position: 'relative' }}
          >
            <div className="polaroid-tape" />
            <button
              type="button"
              onClick={() => onOpenLightbox([{ ...photo, label: month.name }], 0)}
              style={{ width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'zoom-in', display: 'block' }}
            >
              <div className="polaroid-frame" style={{ transform: 'rotate(1.2deg)' }}>
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  style={{ aspectRatio: '3 / 4', objectFit: 'cover' }}
                />
                <div className="polaroid-frame-caption">{month.revealTitle}</div>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DoubleBirthdayReveal({ month, onOpenLightbox }) {
  const [stage, setStage] = useState(0); // 0 = sunset photo, 1 = surprise photo
  const current = month.photos[stage];

  return (
    <div style={{ maxWidth: '410px', margin: '0 auto' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={current.src}
          initial={{ opacity: 0, y: 14, rotate: stage === 0 ? -2 : 2 }}
          animate={{ opacity: 1, y: 0, rotate: stage === 0 ? -1.4 : 1.4 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          style={{ position: 'relative' }}
        >
          <div className="polaroid-tape" />
          <button
            type="button"
            onClick={() =>
              onOpenLightbox(
                month.photos.map((p) => ({ ...p, label: 'October 8th' })),
                stage
              )
            }
            style={{ width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'zoom-in', display: 'block' }}
          >
            <div className="polaroid-frame">
              <img
                src={current.src}
                alt={current.caption}
                loading="lazy"
                style={{ aspectRatio: '3 / 4', objectFit: 'cover' }}
              />
              <div className="polaroid-frame-caption">{current.caption}</div>
            </div>
          </button>
        </motion.div>
      </AnimatePresence>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.55rem',
          marginTop: '1.25rem',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          className={`btn ${stage === 0 ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '0.5rem 1.05rem', fontSize: '0.82rem' }}
          onClick={() => setStage(0)}
        >
          <span>1. The sunset</span>
        </button>
        <button
          type="button"
          className={`btn ${stage === 1 ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '0.5rem 1.05rem', fontSize: '0.82rem' }}
          onClick={() => setStage(1)}
        >
          <Sparkles size={13} />
          <span>2. The surprise</span>
        </button>
      </div>
    </div>
  );
}

function SinglePolaroid({ month, onOpenLightbox, isFinale = false, isLandscape = false }) {
  const [warmFilter, setWarmFilter] = useState(false);
  const photo = month.photos[0];

  return (
    <div style={{ maxWidth: isLandscape ? '480px' : isFinale ? '440px' : '400px', margin: '0 auto', position: 'relative' }}>
      {isFinale && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-20px',
            borderRadius: '28px',
            background: 'radial-gradient(circle, var(--gold-soft) 0%, transparent 70%)',
            filter: 'blur(20px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="polaroid-tape" />
        <button
          type="button"
          onClick={() => onOpenLightbox([{ ...photo, label: month.name }], 0)}
          style={{ width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'zoom-in', display: 'block' }}
        >
          <div
            className="polaroid-frame"
            style={{
              transform: isFinale ? 'rotate(0deg)' : `rotate(${isLandscape ? 1.2 : -1.2}deg)`,
              boxShadow: isFinale
                ? '0 32px 90px rgba(0,0,0,0.45), 0 0 0 1px var(--border-strong)'
                : undefined,
            }}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              style={{
                aspectRatio: isLandscape ? '4 / 3' : '3 / 4',
                objectFit: 'cover',
                filter: warmFilter ? 'sepia(0.28) contrast(1.04) saturate(1.08)' : 'none',
                transition: 'filter 0.4s ease',
              }}
            />
            <div className="polaroid-frame-caption">{photo.caption}</div>
          </div>
        </button>

        {month.interaction === 'tilted' && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
              onClick={() => setWarmFilter((prev) => !prev)}
            >
              {warmFilter ? 'Original photo' : 'Warm filter'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MonthChapter({ month, index, onOpenLightbox }) {
  const [noteOpen, setNoteOpen] = useState(false);
  const isReversed = index % 2 === 1;
  const usesFlip = month.interaction === 'flip';

  const renderMedia = () => {
    switch (month.interaction) {
      case 'videocall':
        return <VideoCallShowcase month={month} onOpenLightbox={onOpenLightbox} />;
      case 'stack':
        return <PolaroidStack month={month} onOpenLightbox={onOpenLightbox} />;
      case 'flip':
        return <FlipPolaroid month={month} onOpenLightbox={onOpenLightbox} />;
      case 'film':
        return <FilmStripCard month={month} onOpenLightbox={onOpenLightbox} />;
      case 'reveal':
        return <RevealGiftCard month={month} onOpenLightbox={onOpenLightbox} />;
      case 'double-reveal':
        return <DoubleBirthdayReveal month={month} onOpenLightbox={onOpenLightbox} />;
      case 'pressed':
        return <SinglePolaroid month={month} onOpenLightbox={onOpenLightbox} isLandscape />;
      case 'finale':
        return <SinglePolaroid month={month} onOpenLightbox={onOpenLightbox} isFinale />;
      default:
        return <SinglePolaroid month={month} onOpenLightbox={onOpenLightbox} />;
    }
  };

  return (
    <section id={month.id} className="section-block">
      <div className="container">
        <div className={`month-grid ${isReversed ? 'is-reversed' : ''}`}>
          <motion.div
            className="month-media"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            {renderMedia()}
          </motion.div>

          <motion.div
            className="month-copy"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <motion.div
              className="month-number-bg"
              aria-hidden="true"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 0.55, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65 }}
            >
              {month.number}
            </motion.div>

            <motion.div
              className="eyebrow"
              style={{ marginBottom: '0.7rem' }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: 0.06 }}
            >
              {month.kind === 'videocall' ? <Video size={13} /> : <Calendar size={13} />}
              <span>
                {month.name} 2026
                {month.kind === 'videocall' ? ' · Video call' : ''}
              </span>
            </motion.div>

            <motion.h2
              className="font-display"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              style={{
                fontSize: 'clamp(1.9rem, 4.2vw, 2.95rem)',
                fontWeight: 400,
                lineHeight: 1.1,
                marginBottom: '0.8rem',
              }}
            >
              {month.title}
            </motion.h2>

            <motion.p
              className="font-hand"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              style={{
                fontSize: 'clamp(1.38rem, 2.6vw, 1.65rem)',
                lineHeight: 1.3,
                color: 'var(--accent)',
                marginBottom: '1.25rem',
              }}
            >
              “{month.quote}”
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              style={{
                color: 'var(--text-muted)',
                fontSize: '0.98rem',
                lineHeight: 1.8,
                marginBottom: usesFlip ? '0.5rem' : '1.5rem',
              }}
            >
              {month.paragraph}
            </motion.p>

            {/* Show separate note button only when the card doesn't already flip to show it */}
            {!usesFlip && (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setNoteOpen((prev) => !prev)}
                >
                  <Heart
                    size={14}
                    style={{ color: 'var(--accent)' }}
                    fill={noteOpen ? 'currentColor' : 'none'}
                  />
                  <span>{noteOpen ? 'Hide note' : 'Read note'}</span>
                </button>

                <AnimatePresence>
                  {noteOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -4, height: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        className="glass-card"
                        style={{
                          marginTop: '0.95rem',
                          padding: '1.05rem 1.25rem',
                          borderColor: 'var(--border-strong)',
                        }}
                      >
                        <p
                          className="font-hand"
                          style={{ fontSize: '1.4rem', color: 'var(--gold)', lineHeight: 1.32 }}
                        >
                          “{month.hiddenNote}”
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
