# TeamBuilder

A production-ready fantasy football team builder with an interactive 3D formation editor, animation timeline, and rich player analytics — built with React, TypeScript, Three.js, and Material UI.

## Features

- **Fantasy Team Builder** — Drag-and-drop squad building with budget management, position limits, and auto-best-team generation
- **Player Database** — Browse, search, and filter 24 players with stats, form indicators, and career history
- **Player Profiles** — Deep analytics per player including match history, season stats, radar/line/bar charts
- **3D Formation Editor** — Interactive pitch with draggable humanoid player models and a soccer ball, powered by React Three Fiber
- **Keyframe Animation** — Frame-by-frame animation timeline with playback preview, scrubbing, speed control, directional movement arrows, and WebM video export
- **Saved Animations** — Persistent animation library with save, load, rename, delete, and 2D mini-pitch preview
- **Auto-Persist** — Working state is automatically saved to prevent data loss across sessions
- **Dark Theme** — Polished dark UI with glassmorphism, gradients, and Framer Motion transitions

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build | Vite |
| UI | Material UI (MUI 7) + Emotion |
| 3D | Three.js + React Three Fiber + Drei |
| Animation | Framer Motion |
| Charts | Recharts |
| Routing | React Router v7 |
| Storage | localStorage (auto-save + animation library) |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── App.tsx                          # Routes & layout
├── components/
│   ├── common/
│   │   ├── Navbar.tsx               # Top navigation bar
│   │   └── PlayerCard.tsx           # Reusable player card
│   └── 3d/
│       ├── FormationEditor3D.tsx    # 3D pitch, humanoid models, ball, arrows
│       ├── HeroBall3D.tsx           # Landing page 3D hero
│       ├── ParticleField.tsx        # Floating particle background
│       ├── StadiumScene.tsx         # Stadium arc background
│       ├── Card3DEffect.tsx         # Pointer-tracking 3D card tilt
│       └── index.tsx                # Lazy-loaded 3D wrappers
├── features/
│   ├── landing/LandingPage.tsx      # Marketing landing page
│   ├── fantasy/
│   │   ├── FantasyPage.tsx          # Team builder layout
│   │   ├── PlayerList.tsx           # Available players panel
│   │   ├── SelectedTeam.tsx         # Selected squad panel
│   │   └── useFantasy.ts           # Budget & squad logic
│   ├── player/
│   │   ├── PlayersPage.tsx          # All players grid
│   │   └── PlayerDetailPage.tsx     # Individual player profile
│   └── formation/
│       ├── FormationEditorPage.tsx   # Full-screen 3D editor
│       ├── SavedAnimationsPage.tsx   # Animation library dashboard
│       ├── useAnimationTimeline.ts   # Keyframe store & interpolation
│       ├── TimelinePanel.tsx         # Timeline UI controls
│       └── useVideoExport.ts        # MediaRecorder WebM export
├── services/
│   ├── mockApi.ts                   # 24-player mock dataset
│   └── animationStorage.ts         # CRUD for saved animations
└── types/
    └── player.ts                    # Player, Position, Match types
```

## Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Landing | Hero with 3D ball, features, testimonials |
| `/builder` | Team Builder | Build your squad with budget constraints |
| `/players` | Players | Browse & filter all players |
| `/player/:id` | Player Detail | Full stats, charts, match history |
| `/formation-editor` | 3D Editor | Drag players on a 3D pitch, animate formations |
| `/animations` | Animations | View, load, replay, and manage saved animations |

## License

MIT
