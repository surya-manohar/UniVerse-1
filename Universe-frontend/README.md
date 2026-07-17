# UniVerse Frontend — Build Progress

Stack: React + TypeScript + Vite + TailwindCSS v3.4.17 + Redux Toolkit + RTK Query + React Router + Axios + Framer Motion

Backend reference: UniVerse Backend Integration Guide (Phase 7 — Marketplace complete, Phases 8-14 pending)
Base URL (dev): http://localhost:8080

## How to resume this project in a new Claude chat
Paste this README + say: "I'm continuing the UniVerse frontend build, here's my progress so far, give me the next file."
Also mention: "We just finished axiosClient.ts and base types. Next file needed is authApi.ts."

## Project scaffold commands (already run)
```bash
npm create vite@latest universe-frontend -- --template react-ts
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install @reduxjs/toolkit react-redux react-router-dom axios framer-motion
npm install -D @types/node
```

## Folder structure
Feature-based: api/, app/, features/{landing,auth,profile,marketplace}/, components/{common,layout}/, routes/, types/

## Confirmed working
- [x] Vite dev server running (localhost:5173)
- [x] Tailwind v3.4.17 confirmed styling correctly
- [x] Path alias `@/*` → `./src/*` configured
- [x] React Router wired in App.tsx (/, /login, /register)
- [x] Landing page live with Framer Motion animations
- [x] Register page live — validation working, mock submit redirects to /login
- [x] Login page live — validation working, mock submit redirects to /
- [x] Base types created (auth/user/product)
- [x] axiosClient.ts created (Bearer token interceptor + 401 handler, both wired via setter functions to avoid circular imports with Redux store — store will call setTokenGetter/setUnauthorizedHandler once it exists)

## Build order
1. [x] Project scaffold (vite.config.ts, tailwind.config.js, tsconfig.json, index.css)
2. [x] Landing Page
3. [x] Register Page (UI + validation only, not yet wired to backend)
4. [x] Login Page (UI + validation only, not yet wired to backend)
5. [x] Base types (auth.types.ts, user.types.ts, product.types.ts)
6. [x] axiosClient.ts (Bearer token interceptor + 401 redirect)
7. [ ] authApi.ts  ← NEXT FILE NEEDED
8. [ ] authSlice.ts + app/store.ts + app/hooks.ts (must call setTokenGetter/setUnauthorizedHandler from axiosClient.ts here)
9. [ ] Wire Register + Login pages to real authApi/authSlice (replace mock submit — TODO comments already in both files marking exactly where)
10. [ ] ProtectedRoute.tsx + AppRouter.tsx (move routing out of App.tsx into routes/)
11. [ ] Navbar / layout
12. [ ] userApi.ts + ProfilePage.tsx (view/edit + avatar upload)
13. [ ] productApi.ts
14. [ ] ProductListPage.tsx (pagination/search/filter)
15. [ ] ProductDetailPage.tsx
16. [ ] CreateListingPage.tsx + image upload
17. [ ] Wishlist toggle button/hook

## Known backend gaps (don't build screens for these yet)
- No GET /api/wishlist (list view) — toggle only
- No GET /api/categories — categories hardcoded for now
- No global error handler — build defensively, check response.ok/status before parsing error body
- No refresh tokens — user re-logs in after 24h JWT expiry
- Freelancing/Chat/Payments/AI/Notifications/Admin — entirely unbuilt (Phases 8-14)

## Files delivered so far
- [x] README.md
- [x] vite.config.ts, tailwind.config.js, postcss.config.js, tsconfig.json, tsconfig.app.json
- [x] src/index.css
- [x] .env (VITE_API_BASE_URL=http://localhost:8080)
- [x] src/features/landing/LandingPage.tsx
- [x] src/features/auth/RegisterPage.tsx
- [x] src/features/auth/LoginPage.tsx
- [x] src/App.tsx (Landing + Register + Login all wired for real)
- [x] src/types/auth.types.ts
- [x] src/types/user.types.ts
- [x] src/types/product.types.ts
- [x] src/api/axiosClient.ts

## Notes / decisions made
- Token storage: in-memory Redux state, NOT localStorage (XSS safety), refresh via /me call on page load
- CORS is wide open in dev, don't worry about it locally
- Tailwind version is v3.4.17 — uses @tailwind directives, NOT v4's @import syntax
- Register/Login built as UI+validation-only first (local state, mock submit), TODO comments mark exactly where real authApi calls go in
- Register form fields match backend exactly: fullName (required), email (required, valid), password (required, min 8 chars), universityName (optional)
- Login form fields match backend exactly: email (required), password (required) — backend returns generic 400 on bad creds, so login error message stays generic
- axiosClient.ts uses setTokenGetter()/setUnauthorizedHandler() pattern to avoid circular imports between axios client and Redux store — authSlice.ts (next-next file) must call both of these once the store is created
- Base URL comes from .env via VITE_API_BASE_URL, defaults to http://localhost:8080 if missing