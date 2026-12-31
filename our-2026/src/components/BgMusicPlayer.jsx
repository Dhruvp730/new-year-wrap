import { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Gentle warm music-box chord progression used when no local MP3 is added yet
const MELODY = [
  { notes: [261.63, 329.63, 392.0], lead: 523.25 }, // Cmaj
  { notes: [220.0, 261.63, 329.63], lead: 493.88 }, // Am
  { notes: [174.61, 220.0, 261.63], lead: 440.0 },  // Fmaj
  { notes: [196.0, 246.94, 293.66], lead: 392.0 },  // G
];

export default function BgMusicPlayer({ playing, onToggle, audioSrc }) {
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const usingFallbackRef = useRef(!audioSrc);

  // Stop Web Audio synth cleanly
  const stopSynth = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Start soft ambient music-box loop
  const startSynth = () => {
    stopSynth();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const playChord = () => {
      const bar = MELODY[stepRef.current % MELODY.length];
      const now = ctx.currentTime;

      // Soft warm pad chord
      bar.notes.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.022, now + 0.5);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 3.2);
      });

      // Gentle music-box sparkle note
      const leadNotes = [bar.lead, bar.notes[2] * 2, bar.notes[1] * 2];
      leadNotes.forEach((freq, idx) => {
        const t = now + idx * 0.72;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.028, t + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 1.2);
      });

      stepRef.current += 1;
    };

    playChord();
    timerRef.current = setInterval(playChord, 2900);
  };

  useEffect(() => {
    usingFallbackRef.current = !audioSrc;
    if (!playing) {
      if (audioRef.current) audioRef.current.pause();
      stopSynth();
      return;
    }

    if (audioSrc && audioRef.current) {
      stopSynth();
      audioRef.current.volume = 0.45;
      audioRef.current.play().catch(() => {
        usingFallbackRef.current = true;
        startSynth();
      });
    } else {
      startSynth();
    }

    return () => {
      stopSynth();
    };
  }, [playing, audioSrc]);

  useEffect(() => {
    return () => {
      stopSynth();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return (
    <>
      {audioSrc && <audio ref={audioRef} src={audioSrc} loop preload="none" />}

      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? 'Mute background music' : 'Play background music'}
        style={{
          position: 'fixed',
          bottom: '1.15rem',
          right: '1.15rem',
          zIndex: 95,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.58rem 0.95rem',
          borderRadius: '999px',
          background: 'var(--glass-nav)',
          border: '1px solid var(--border-strong)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          boxShadow: 'var(--shadow-md)',
          color: 'var(--text)',
          fontSize: '0.8rem',
          fontWeight: 500,
          cursor: 'pointer',
        }}
      >
        {playing ? (
          <>
            <Volume2 size={15} style={{ color: 'var(--gold)' }} />
            <span>Music on</span>
          </>
        ) : (
          <>
            <VolumeX size={15} style={{ color: 'var(--text-subtle)' }} />
            <span>Music off</span>
          </>
        )}
      </button>
    </>
  );
}

