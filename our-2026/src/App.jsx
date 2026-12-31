import { useState, useEffect, useCallback, useMemo } from 'react';
import siteContent from './data/content';
import { ThemeProvider } from './context/ThemeContext';
import Navigation from './components/Navigation';
import OpeningScreen from './components/OpeningScreen';
import FirstDateChapter from './components/FirstDateChapter';
import MonthChapter from './components/MonthChapter';
import SoundtrackSection from './components/SoundtrackSection';
import LittleThingsSection from './components/LittleThingsSection';
import WrappedSection from './components/WrappedSection';
import SecretNotesSection from './components/SecretNotesSection';
import MemoryReceipt from './components/MemoryReceipt';
import FinalLetter from './components/FinalLetter';
import Lightbox from './components/Lightbox';
import BloomDecorations, { ScrollFlowerDivider } from './components/BloomDecorations';
import NewYearBlast from './components/NewYearBlast';
import BgMusicPlayer from './components/BgMusicPlayer';

export default function App() {
  const [showBlast, setShowBlast] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [activeId, setActiveId] = useState('opening');
  const [progress, setProgress] = useState(0);
  const [lightbox, setLightbox] = useState({ items: [], index: null });

  const chapters = useMemo(
    () => [
      { id: 'opening', label: 'Beginning', tag: 'Intro' },
      { id: 'first-date', label: 'First Date', tag: 'Cafe' },
      ...siteContent.months.map((m) => ({
        id: m.id,
        label: m.name,
        tag: m.kind === 'videocall' ? 'Call' : m.number,
      })),
      { id: 'soundtrack', label: 'Our Song', tag: 'Audio' },
      { id: 'little-things', label: 'Little Things', tag: 'Notes' },
      { id: 'wrapped', label: '2026 Recap', tag: '16 frames' },
      { id: 'open-when', label: 'Little Notes', tag: '4 notes' },
      { id: 'memory-receipt', label: 'Memory Bill', tag: 'Stamp' },
      { id: 'final-letter', label: 'Last Note', tag: '2027' },
    ],
    []
  );

  // Accurate scroll progress + active chapter tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);

      const mid = scrollTop + window.innerHeight * 0.35;
      let current = 'opening';
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= mid) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapters]);

  const navigateTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openLightbox = useCallback((items, index) => {
    setLightbox({ items, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, index: null }));
  }, []);

  const changeLightboxIndex = useCallback((newIndex) => {
    setLightbox((prev) => ({ ...prev, index: newIndex }));
  }, []);

  return (
    <ThemeProvider>
      <div className="app-shell">
        <div className="ambient-canvas" aria-hidden="true" />
        <div className="grain-overlay" aria-hidden="true" />
        <BloomDecorations />

        <NewYearBlast
          visible={showBlast}
          names={siteContent.names}
          onEnter={() => {
            setShowBlast(false);
            setMusicPlaying(true);
          }}
        />

        <BgMusicPlayer
          playing={musicPlaying}
          onToggle={() => setMusicPlaying((prev) => !prev)}
          audioSrc={siteContent.soundtrack.song.audioFile}
        />

        <Navigation
          chapters={chapters}
          months={siteContent.months}
          activeId={activeId}
          showNav={showNav}
          setShowNav={setShowNav}
          onNavigate={navigateTo}
          progress={progress}
        />

        <main>
          <OpeningScreen
            content={siteContent.opening}
            names={siteContent.names}
            onBegin={() => navigateTo('first-date')}
          />

          <FirstDateChapter
            content={siteContent.firstDate}
            onOpenLightbox={openLightbox}
          />

          <ScrollFlowerDivider />

          {siteContent.months.map((month, idx) => (
            <MonthChapter
              key={month.id}
              month={month}
              index={idx}
              onOpenLightbox={openLightbox}
            />
          ))}

          <ScrollFlowerDivider />

          <SoundtrackSection content={siteContent.soundtrack} />

          <ScrollFlowerDivider />

          <LittleThingsSection content={siteContent.littleThings} />

          <ScrollFlowerDivider />

          <WrappedSection
            content={siteContent.wrapped}
            onOpenLightbox={openLightbox}
          />

          <ScrollFlowerDivider />

          <SecretNotesSection notes={siteContent.secretNotes} />

          <ScrollFlowerDivider />

          <MemoryReceipt
            content={siteContent.receipt}
            onOpenLightbox={openLightbox}
          />

          <ScrollFlowerDivider />

          <FinalLetter
            content={siteContent.finalLetter}
            finalScratch={siteContent.finalScratch}
          />
        </main>

        <Lightbox
          items={lightbox.items}
          index={lightbox.index}
          onClose={closeLightbox}
          onChange={changeLightboxIndex}
        />
      </div>
    </ThemeProvider>
  );
}
