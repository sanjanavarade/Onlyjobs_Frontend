# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (Vite, targets port 3000; falls back to 3001 if occupied)
npm run build        # Production build to dist/
npm run preview      # Preview production build
```

Required in `.env.local`:
```
VITE_API_URL=http://localhost:8000   # Backend URL
GEMINI_API_KEY=your_key             # AI resume matcher
```

## Directory structure

Source files are organized into subdirectories (not flat):
- `context/` — `AuthContext.tsx`, `ThemeContext.tsx`
- `pages/` — one file per route
- `components/` — `Navbar.tsx`
- `services/` — `api.ts`, `geminiService.ts`
- `lib/` — stub files only (`auth.ts`, `stackApp.ts` are empty after Neon Auth removal)

## Architecture

### Auth flow (`context/AuthContext.tsx`)
JWT-based — no third-party auth SDK. Token lives in a `useRef` inside `AuthProvider` (in-memory only; lost on page reload — user must re-login).

The token is shared with `api.ts` via a setter pattern:
```ts
// AuthContext registers the getter once on mount:
setTokenGetter(async () => tokenRef.current);

// api.ts calls it before every request:
const token = await tokenGetter();
headers['Authorization'] = `Bearer ${token}`;
```

`login(email, password, role)` → `POST /api/auth/login` → stores token + user + navigates to role dashboard.
`register(email, password, name, role)` → `POST /api/auth/register` → same result.
`logout()` → clears token ref + user state + navigates to `/login`.

**AuthProvider must be inside `<Router>`** (it uses `useNavigate`). Current order in `App.tsx`:
```
ThemeProvider → Router → AuthProvider → AppContent
```

### Role mapping
Frontend `UserRole` enum uses uppercase (`JOB_SEEKER`, `REFERRER`, `ADMIN`). Backend uses lowercase strings (`job_seeker`, `recruiter`, `admin`). The mapping lives in `AuthContext.tsx`:
```ts
const roleMap = { job_seeker: UserRole.JOB_SEEKER, recruiter: UserRole.REFERRER, admin: UserRole.ADMIN };
```
The dashboard redirect after login is driven by the backend's returned `role` string, not what the user selected on the login page.

### API client (`services/api.ts`)
Thin fetch wrapper. `BASE` defaults to `http://localhost:8000`. All methods (`get`, `post`, `put`, `delete`) auto-inject the Bearer token via the registered `tokenGetter`. Throws `Error(err.error)` on non-2xx responses — caught in UI as `err.message`.

### Routing (`App.tsx`)
`HashRouter` — all URLs are `/#/path`. Three protected route groups guarded by `ProtectedRoute` which checks `user.role` from `AuthContext`. Unauthenticated → `/login`. Wrong role → `/`.

### Data layer
Pages fetch from the real backend on mount via `useEffect → api.get(...)`. Mock data in `constants.ts` (`MOCK_JOBS`, `MOCK_REFERRALS`) is no longer used by any page — it exists as a reference only.

**Status string mismatch**: Backend uses `app_status` enum (`applied`, `shortlisted`, `rejected`, `interview`, `hired`). Frontend `ReferralStatus` enum uses different values (`REQUESTED`, `REVIEWED`, etc.) — used only for the timeline display in `JobSeekerDashboard`. The raw backend status string is shown in the badge; the enum is used only to determine which timeline steps are highlighted.

### AI integration (`services/geminiService.ts`)
Calls `gemini-3-flash-preview` with a structured JSON response schema. Returns `{ matchPercentage, keySkillsMatch, missingSkills, suggestions }`. Falls back to mock data on error. `GEMINI_API_KEY` is injected at build time via `vite.config.ts` as `process.env.API_KEY` and `process.env.GEMINI_API_KEY`.

### Styling
Tailwind CSS via CDN in `index.html` (not PostCSS). Dark mode uses the `class` strategy — toggled by adding/removing `dark` on `<html>`. `ThemeContext` persists the preference to `localStorage`. Custom `brand` color palette and glass-morphism utilities are defined inline in `index.html`.
