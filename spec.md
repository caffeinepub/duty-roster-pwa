# Duty Roster PWA

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Progressive Web App (PWA) with manifest and service worker for offline support and Android home screen installability
- Monthly calendar view with swipe/button navigation between months
- Current date highlight
- Date tap to open day detail panel
- Roster pattern auto-generation starting 2 March 2026: 2 days Night Duty → 2 days Off → 2 days Morning Duty (repeating continuously)
- Duty color coding: Night Duty = Dark Indigo (#312e81), Morning Duty = Light Indigo (#a5b4fc), Off = Grey (#d1d5db)
- 2026 holiday marking with badge/icon and distinct background:
  - 4 Mar – Holi
  - 27 May – Idul Zuha
  - 15 Aug – Independence Day
  - 2 Oct – Mahatma Gandhi Jayanti
  - 20 Oct – Dussehra
  - 9 Nov – Diwali
  - 24 Nov – Guru Nanak Birthday
  - 25 Dec – Christmas
- Daily to-do list per date: add, checkbox (complete), edit, delete
- localStorage persistence for all todo data
- IndiGo Airlines-inspired UI: indigo/white palette, rounded cards, soft shadows, smooth animations

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Backend: minimal Motoko actor (no persistent data needed; all data stored in localStorage on frontend)
2. Frontend:
   - PWA manifest and service worker registration
   - App shell with indigo/white IndiGo-inspired theme
   - Calendar component: monthly grid, prev/next navigation, today highlight, holiday badges, duty color per cell
   - Roster engine: pure function to compute duty type for any date based on pattern starting 2 Mar 2026
   - Holiday map: hardcoded 2026 holidays
   - Day detail panel/modal: shows duty type, holiday info, and todo list for selected date
   - Todo component: add/edit/delete/checkbox, stored in localStorage keyed by date
   - Smooth CSS transitions for month switching
