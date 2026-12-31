# Our 2026 — Dhruv & Charul

A personal, interactive digital scrapbook capturing a year of memories. Built as a surprise New Year gift.

## 🌟 Features

- **Opening Experience** — Animated envelope with a personal letter
- **First Date Chapter** — Special Polaroid-style presentation of the Dream Catchers Cafe memory
- **12 Monthly Chapters** — Each with unique themes, photos, quotes, and interactive elements
- **Interactive Scrapbook Elements**:
  - Polaroid flip (tap to reveal hidden messages)
  - Chat bubbles & message threads
  - Film strip viewer
  - Digital diary
  - Vinyl record player
  - Gift unwrap animation
  - Pressed flowers
  - Birthday surprise reveal
  - Memory drawer
  - Photo mosaic
- **Soundtrack Section** — Interactive vinyl player with rotating record and tonearm
- **Little Things I Love About You** — Expandable note cards
- **2026 Wrapped** — Annual recap with stats, favorite photos, and full-year collage
- **Final Letter** — Animated envelope with a heartfelt letter from Dhruv
- **Special Interactions** — Floating stars, scratch cards, secret envelopes, surprise button
- **Dual Theme** — Dark (midnight purple) and Light (warm cream) modes
- **Mobile-First** — Optimized for Android and iPhone

## 🛠 Tech Stack

- React 18 + Vite
- Framer Motion for animations
- Lucide React for icons
- CSS Custom Properties for theming
- Google Fonts (Cormorant Garamond, Dancing Script, Inter)

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── interactions/     # Interactive scrapbook components
│   ├── OpeningScreen.jsx
│   ├── FirstDateChapter.jsx
│   ├── MonthChapter.jsx
│   ├── SoundtrackSection.jsx
│   ├── LittleThingsSection.jsx
│   ├── WrappedSection.jsx
│   ├── FinalLetter.jsx
│   ├── FinalScratchCard.jsx
│   ├── Navigation.jsx
│   ├── FloatingStars.jsx
│   ├── ScratchCard.jsx
│   ├── SecretEnvelopes.jsx
│   └── OneMoreThing.jsx
├── context/
│   └── ThemeContext.jsx
├── data/
│   └── content.js        # All personal content (EDIT THIS)
├── App.jsx
├── main.jsx
└── index.css
```

## ✏️ Customizing Content

All personal content is in `src/data/content.js`. Edit this file to personalize:

- **Names & nicknames** — `names` object
- **Opening letter** — `opening.letterContent`
- **First date message** — `firstDate.message` and `hiddenNote`
- **Monthly chapters** — `months` array (each has title, quote, photos, paragraph, hiddenNote)
- **Soundtrack** — `soundtrack.songs` array
- **Little things** — `littleThings` array
- **2026 Wrapped stats** — `wrapped` object
- **Final letter** — `finalLetter.content`
- **Special interactions** — `interactions` object

### Adding Photos

1. Place photos in `public/assets/`
2. Update the photo paths in `content.js` (e.g., `/assets/your-photo.jpg`)
3. Photos are automatically lazy-loaded

### Adding Music

1. Place audio files in `public/assets/audio/`
2. Update `soundtrack.songs` with `audioFile` paths
3. The vinyl player supports local audio files

## 🎨 Theming

Two themes included:
- **Dark** — Midnight purple, burgundy, gold accents
- **Light** — Warm cream, vintage paper, blush pink

Toggle with the sun/moon button (top-right). Preference saved to localStorage.

## 📱 Mobile Optimization

- Touch-friendly interactions (tap, swipe, scratch)
- Responsive layouts (CSS Grid + Flexbox)
- Optimized images with lazy loading
- Reduced motion support
- Viewport-safe fixed elements

## 💝 Personal Details Included

- **First Date**: Dream Catchers Cafe, Delhi
- **Nicknames**: Beboo, Madam Ji
- **Our Song**: Bairan by Banjare
- **Best Memory**: December trip
- **Birthday Surprise**: October 8th

## ⚠️ Known Issues

### Windows Build Issue
**Problem**: `vite build` fails on Windows with "Cannot create a file when that file already exists (os error 183)" due to a rolldown bundler issue.

**Workarounds**:
1. **Use dev server for testing** — `npm run dev` works perfectly
2. **Build on WSL/Linux/macOS** — Cross-platform builds work fine
3. **Use Vercel/Netlify** — Deploy directly from Git, they handle builds on Linux
4. **Manual workaround** — Delete `dist` folder completely before build: `Remove-Item -Recurse -Force dist -ErrorAction SilentlyContinue`

**Status**: This is a known Vite/rolldown issue on Windows. The dev server and all functionality work correctly.

## 📝 License

Personal project — not for commercial use.