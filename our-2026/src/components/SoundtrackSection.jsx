import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Music, Play, Pause, ExternalLink } from 'lucide-react';

export default function SoundtrackSection({ content }) {
  const { song } = content;
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (playing && song.audioFile) {
      audioRef.current.play().catch(() => setPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [playing, song.audioFile]);

  const handleToggle = () => {
    setPlaying((prev) => !prev);
  };

  return (
    <section id="soundtrack" className="section-block">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="glass-card"
          style={{
            padding: 'clamp(2rem, 5vw, 3.25rem)',
            textAlign: 'center',
          }}
        >
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            <Music size={13} />
            <span>Our Song</span>
          </div>

          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3rem)',
              fontWeight: 400,
              marginBottom: '0.5rem',
            }}
          >
            {content.title}
          </h2>

          <p style={{ color: 'var(--text-muted)', marginBottom: '2.25rem' }}>
            {content.subtitle}
          </p>

          <div className="vinyl-stage" style={{ marginBottom: '2rem' }}>
            <div className={`vinyl-disc ${playing ? 'is-spinning' : ''}`}>
              <div className="vinyl-center">
                <span className="font-display" style={{ fontSize: '0.9rem', fontWeight: 600, position: 'relative', top: '-12px' }}>
                  {song.title}
                </span>
                <span style={{ fontSize: '0.68rem', opacity: 0.85, position: 'relative', top: '12px' }}>
                  {song.artist}
                </span>
              </div>
            </div>
          </div>

          <h3 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 500 }}>
            {song.title}
          </h3>
          <p style={{ color: 'var(--gold)', fontSize: '0.9rem', marginBottom: '0.85rem' }}>
            {song.artist}
          </p>
          <p
            className="font-hand"
            style={{
              fontSize: '1.42rem',
              color: 'var(--text-muted)',
              maxWidth: '420px',
              margin: '0 auto 1.75rem',
            }}
          >
            “{song.note}”
          </p>

          {song.audioFile ? (
            <div style={{ maxWidth: '340px', margin: '0 auto' }}>
              <button type="button" className="btn btn-primary" onClick={handleToggle}>
                {playing ? <Pause size={16} /> : <Play size={16} />}
                <span>{playing ? 'Pause' : 'Play our song'}</span>
              </button>
              <div
                style={{
                  marginTop: '1rem',
                  height: '4px',
                  borderRadius: '999px',
                  background: 'var(--border)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, var(--accent), var(--gold))',
                  }}
                />
              </div>
              <audio
                ref={audioRef}
                src={song.audioFile}
                loop
                onTimeUpdate={(e) => {
                  const el = e.currentTarget;
                  if (el.duration) setProgress((el.currentTime / el.duration) * 100);
                }}
              />
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                flexWrap: 'wrap',
              }}
            >
              <button type="button" className="btn btn-secondary" onClick={handleToggle}>
                {playing ? <Pause size={15} /> : <Play size={15} />}
                <span>{playing ? 'Pause' : 'Spin it'}</span>
              </button>
              <a
                href={song.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Listen on Spotify</span>
                <ExternalLink size={14} />
              </a>
              <a
                href={song.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>YouTube</span>
                <ExternalLink size={14} />
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
