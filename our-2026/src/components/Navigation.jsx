import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navigation({
  chapters,
  months,
  activeId,
  showNav,
  setShowNav,
  onNavigate,
  progress,
}) {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <header className="top-bar">
        <div className="top-bar-pill">
          <button
            type="button"
            className="icon-btn"
            aria-label={showNav ? 'Close chapters menu' : 'Open chapters menu'}
            onClick={() => setShowNav((prev) => !prev)}
          >
            {showNav ? <X size={18} /> : <Menu size={18} />}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('opening')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text)',
              paddingRight: '0.35rem',
            }}
          >
            <span className="font-display" style={{ fontSize: '0.98rem', fontWeight: 500 }}>
              Our 2026
            </span>
          </button>
        </div>

        <nav className="top-bar-pill desktop-only" aria-label="Months quick jump">
          <div className="month-strip">
            {months.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`month-pill ${activeId === m.id ? 'active' : ''}`}
                onClick={() => onNavigate(m.id)}
              >
                {m.name.slice(0, 3)}
              </button>
            ))}
          </div>
        </nav>

        <div className="top-bar-pill">
          <button
            type="button"
            className="icon-btn"
            aria-label={theme === 'dark' ? 'Switch to light linen theme' : 'Switch to candlelight dark theme'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {showNav && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNav(false)}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 130,
                background: 'rgba(10, 7, 10, 0.58)',
                backdropFilter: 'blur(6px)',
              }}
            />

            <motion.aside
              key="drawer-panel"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: '310px',
                maxWidth: '86vw',
                zIndex: 140,
                background: 'var(--bg-soft)',
                borderRight: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <div
                style={{
                  padding: '1.25rem 1.4rem',
                  borderBottom: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Sparkles size={16} style={{ color: 'var(--gold)' }} />
                  <span className="font-display" style={{ fontSize: '1.2rem', fontWeight: 500 }}>
                    Chapters
                  </span>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Close chapters menu"
                  onClick={() => setShowNav(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: '0.85rem 1rem', overflowY: 'auto', flex: 1 }}>
                {chapters.map((chapter) => {
                  const isActive = activeId === chapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => {
                        onNavigate(chapter.id);
                        setShowNav(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '0.7rem 0.9rem',
                        marginBottom: '0.2rem',
                        borderRadius: '12px',
                        border: `1px solid ${isActive ? 'var(--border-strong)' : 'transparent'}`,
                        background: isActive ? 'var(--accent-soft)' : 'transparent',
                        color: isActive ? 'var(--text)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        textAlign: 'left',
                        fontSize: '0.92rem',
                        fontWeight: isActive ? 600 : 400,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span>{chapter.label}</span>
                      {chapter.tag && (
                        <span
                          style={{
                            fontSize: '0.7rem',
                            color: isActive ? 'var(--gold)' : 'var(--text-subtle)',
                            letterSpacing: '0.06em',
                          }}
                        >
                          {chapter.tag}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  padding: '1.1rem 1.4rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span className="font-hand" style={{ fontSize: '1.25rem', color: 'var(--gold)' }}>
                  Dhruv &amp; Charul
                </span>
                <span>{Math.round(progress)}% read</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
