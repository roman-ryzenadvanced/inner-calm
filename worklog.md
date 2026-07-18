---
Task ID: 2
Agent: Main
Task: Add i18n, cloud save, scoring, goals, Apple UI overhaul

Work Log:
- Created full i18n system with 120+ translation keys in 3 languages (English, Russian, Hebrew)
- Built I18nProvider context with localStorage persistence and RTL support for Hebrew
- Added language selector on welcome screen with flag icons
- Created progress store with Zustand persist (localStorage) for: total points, level, streak, session history, goals
- Implemented scoring system: points per session (duration-based + SUD reduction bonuses + streak bonuses), level thresholds
- Built goals system with 5 goal types: total sessions, weekly sessions, SUD target, streak, total minutes
- Added cloud save/load via API routes (Prisma/SQLite): POST /api/save, GET /api/load with token-based access
- Complete Apple-quality UI overhaul: glass morphism cards, spring animations, refined typography, multi-layered gradient background, rounded corners, better spacing
- Updated all 6 EMDR components to use i18n translations
- Full end-to-end verification via agent-browser: all 3 languages, setup → session → complete flow, cloud save, goals screen

Stage Summary:
- 3 languages fully translated: English, Russian, Hebrew (with RTL)
- Language persisted in localStorage, selectable on welcome screen
- Progress (points, level, streak, history) persisted in localStorage via Zustand persist
- Cloud save with unique tokens via /api/save and /api/load
- 5 goal types with progress bars and completion tracking
- Apple-style UI: glass cards, spring animations, refined gradients, better typography
- All lint errors resolved, all screens verified working