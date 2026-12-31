# PROJECT CONTEXT — Our 2026

## Project Overview
A personal, interactive digital scrapbook website created by Dhruv as a New Year surprise gift for Charul. Captures their relationship throughout 2026 with photographs, screenshots, personal messages, and interactive scrapbook elements.

## Personal Details
- **Creator**: Dhruv
- **Recipient**: Charul
- **Nicknames**: Beboo, Madam Ji
- **First Date**: Dream Catchers Cafe, Delhi
- **Our Song**: Bairan by Banjare
- **Most Special Memory**: December trip together
- **Birthday Surprise**: October 8th (Charul's birthday)

## Emotional Tone
**LOVE + NOSTALGIA + HOPE + HAPPINESS**

Key message for 2027: "Things will change. Jo kharab hua hai, sab theek hoga. I hope we find our happiness again, understand each other better, make beautiful memories and have a much happier year together."

## Visual Identity

### Dark World (Default)
- Midnight purple (`#0a060c`)
- Burgundy (`#7b2d46`) and dusty pink (`#c47892`)
- Gold accents (`#d4a574`)
- Tiny glowing stars animation
- Grid paper texture overlay
- Elegant white typography

### Light World
- Warm cream (`#fdf8f3`)
- Vintage paper (`#faf6f0`)
- Soft blush pink (`#e8c4c4`)
- Burgundy headings (`#8b3a4f`)
- Handwritten typography
- Paper textures and scrapbook stickers

### Typography
- **Headings**: Cormorant Garamond (serif, elegant)
- **Accents**: Dancing Script (handwritten)
- **Body**: Inter (readable, modern)

## Asset Inventory (public/assets/)

| File | Month/Use | Type |
|------|-----------|------|
| first-date.jpeg | First Date (Chapter 01) | Photo |
| January-1.jpeg | January | Photo (first trip) |
| January-2.jpeg | January | Photo |
| February-screenshot-1.jpeg | February | Screenshot |
| March-screenshot-1.jpeg | March | Screenshot |
| March-screenshot-2.jpeg | March | Screenshot |
| APRIL-1.jpeg | April | Photo (first stay) |
| May-1.jpeg | May | Photo |
| June-Screenshot.jpeg | June | Screenshot |
| July-1.jpeg | July | Photo |
| August-1.jpeg | August | Photo (Dhruv's birthday) |
| September-1.jpeg | September | Photo |
| October-1.jpeg | October | Photo (sunset) |
| Birthday.jpeg | October | Photo (surprise) |
| November-1.jpeg | November | Photo |
| December-1.jpeg | December | Photo (trip) |

**Total**: 16 images (14 photos + 2 screenshots from Feb/Mar/Jun)

## Chapter Structure

### 1. Opening Screen
- Animated envelope with letter
- "Hey, Charul." → "Before we step into another year..." → "12 months. Countless little moments. One favourite person."
- Tap to open → reveals personal letter → "Let's relive 2026" button

### 2. Chapter 01 — First Date
- Title: "Where our story felt a little more real."
- Large Polaroid with Dream Catchers Cafe location
- Film camera animation
- Hidden note on heart click: "I still remember how nervous I was..."

### 3. Monthly Chapters (12)
Each month has unique theme and interaction:

| Month | Theme | Quote | Interaction |
|-------|-------|-------|-------------|
| January | New Year Journal | "Another year began..." | Polaroid grid with numbered tabs |
| February | Digital Memory | "We didn't get to meet..." | Chat bubble with screenshot |
| March | Message Archive | "Sometimes the smallest..." | Message thread interface |
| April | Polaroid Scrapbook | "The first time we stayed..." | Flip Polaroid |
| May | Film Strip | "Some months just feel..." | Film frame viewer |
| June | Digital Diary | "Not every beautiful memory..." | Diary entries |
| July | Vinyl Record | "Half a year down..." | Rotating vinyl |
| August | Birthday Scrapbook | "My birthday came..." | Gift unwrap |
| September | Pressed Flowers | "The months that don't..." | Flower press book |
| October | Birthday Surprise | "8th October. The day..." | Two-stage reveal |
| November | Memory Box | "As the year winds down..." | Drawer with key |
| December | Grand Finale | "The most special memory..." | Full photo mosaic |

### 4. Soundtrack Section
- Interactive vinyl player
- Rotating record + tonearm animation
- Play/pause, volume, progress
- Playlist with "Bairan by Banjare" as our song
- Supports local audio files

### 5. Little Things I Love About You
- 12 expandable note cards
- Personal messages (editable in content.js)
- "One more thing..." surprise note

### 6. 2026 Wrapped
- Stats: 16 photos, 12 months, favorite month (December), favorite song (Bairan)
- Featured photos: December trip + First date
- Full year photo collage (16 images)
- Final message: "2026, you were something special."

### 7. Final Letter
- Animated envelope (dark theme → light theme letter)
- Full heartfelt letter from Dhruv
- Includes 2027 promise in Hindi/English
- "One more surprise" button → Final scratch card

## Special Interactions (All Mobile-Friendly)

1. **Polaroid Flip** — Tap photo to reveal hidden message on back
2. **Scratch Card** — Scratch to reveal 2027 promise
3. **Secret Envelopes** — 4 envelopes with love notes
4. **Floating Stars** — 12 stars with personal messages
5. **Photo Mosaic** — Expandable grid of all 2026 photos
6. **Memory Calendar** — Visual year calendar
7. **Vinyl Player** — Rotating record with tonearm
8. **Little Things** — Clickable note collection
9. **One More Thing** — Surprise button (appears after 8s)
10. **Final Scratch Card** — "Btw you were my favourite part this year"

## Technical Implementation

### State Management
- React useState/useRef for local component state
- localStorage for theme persistence
- No backend required

### Animations
- Framer Motion for all transitions
- Staggered entrance animations
- 3D transforms for flip effects
- Reduced motion media query support

### Performance
- Lazy loading images (`loading="lazy"`)
- Optimized re-renders with React.memo patterns
- CSS-based animations where possible
- Code splitting via Vite

### Responsive Breakpoints
- Mobile: ≤640px
- Tablet: 641-1024px
- Desktop: >1024px

## Development Phases Completed

✅ Phase 1: Inspect workspace and assets  
✅ Phase 2: Create project structure (Vite + React)  
✅ Phase 3: Implement opening experience  
✅ Phase 4: Implement first-date chapter  
✅ Phase 5: Implement all 12 months  
✅ Phase 6: Implement music player  
✅ Phase 7: Implement interactive scrapbook features  
✅ Phase 8: Implement 2026 Wrapped  
✅ Phase 9: Implement final letter  
✅ Phase 10: Add final scratch card surprise  
✅ Phase 11: Testing and bug fixes  
✅ Phase 12: Documentation (README, PROJECT_CONTEXT)

## Known Limitations
- No audio files included (placeholder entries in soundtrack)
- All photos must be manually added to public/assets/
- Content editing requires rebuilding (no CMS)
- Scratch cards use canvas (may need polyfill for very old browsers)
- **Windows production build fails** — rolldown bundler issue on Windows (os error 183). Dev server works perfectly. Workaround: build on Linux/WSL, deploy via Vercel/Netlify, or use dev server for local viewing.

## Future Enhancements (If Needed)
- Add actual audio files for soundtrack
- Add more photos as they become available
- Add date stamps to monthly chapters
- Add shareable link generation
- Add password protection option