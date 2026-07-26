# SpendSnap — Next.js

A pixel-faithful Next.js (App Router) rewrite of the original single-file
`SpendSnap.html` prototype. Same UI/UX, same animations, same mobile-first
responsive behavior, same localStorage-backed data model — now split into
reusable React components with Tailwind CSS layered under the original
design system, ready to deploy on Vercel.

## What changed vs. the original file

- **Structure**: one 1,400-line HTML file → Next.js App Router project with
  components, screens, contexts, and lib helpers.
- **State**: the original's global mutable `state` object + manual
  `save()`/`refreshAll()` calls → a React Context (`AppStateContext`) with
  proper state updates, still persisted to `localStorage` under the same
  key (`spendsnap_data_v1`) so existing saved data keeps working.
- **Rendering**: manual `innerHTML` string building → JSX components.
- **Charts**: same Chart.js, now driven from `useRef`/`useEffect` inside
  small dedicated chart components instead of global chart instance
  variables.
- **Styling**: the original's exact CSS (design tokens, every component
  class, every animation and media query) is ported verbatim into
  `app/globals.css`, so the visual output is unchanged. Tailwind is
  installed and configured for any new utility-class work, but the visual
  identity itself intentionally still comes from the original CSS to
  guarantee pixel-for-pixel fidelity.
- **Fonts**: Google Fonts (Fraunces, Inter, IBM Plex Mono) now load via
  `next/font` for better performance, using the same CSS variable names
  the original stylesheet already expected.

Everything else — the data model, the math (health score, forecast,
insights), the Free/Pro/Premium gating, CSV/Markdown export, dark mode,
and the simulated upgrade flow — is behaviorally identical to the original.

## Project structure

```
app/
  layout.js          Root layout: fonts, metadata, <html data-theme>
  page.js             Entry point: wraps the app in its providers
  globals.css         Tailwind directives + the ported design system
components/
  AppShell.jsx        Assembles sidebar/topbar/active screen/nav/modals
  Sidebar.jsx         Desktop sidebar nav (≥900px)
  TopBar.jsx          Mobile top bar (brand, plan chip, theme toggle)
  BottomNav.jsx       Mobile bottom nav (<900px)
  Fab.jsx             Floating add-transaction button + flash animation
  Toast.jsx           Toast notifications
  LockOverlay.jsx     Pro/Premium gating overlay used across screens
  TxRows.jsx          Shared transaction list rows (dashboard + full list)
  charts/             Chart.js wrapper components
  modals/             Transaction / Budget / Upgrade modals
screens/
  Dashboard.jsx, Transactions.jsx, Analytics.jsx,
  Budgets.jsx, Pricing.jsx, Settings.jsx
context/
  AppStateContext.jsx Persisted app data + actions (localStorage-backed)
  UIContext.jsx        Transient UI state: nav, modals, toast
lib/
  storage.js          Default state, load/save
  helpers.js          Formatting, totals, health score, insights, export
  icons.jsx           Category icon components + category colors
  ui-icons.jsx         Chrome/nav/action icon components
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploying to Vercel

```bash
npm install -g vercel   # if you don't already have the CLI
vercel
```

Or connect the repo directly in the Vercel dashboard — no environment
variables or backend are required; this is a fully static/client-rendered
app (data lives in the visitor's browser via `localStorage`, exactly like
the original file).

## Turning this into the full SaaS product

The original README (included) describes what a real backend would add:
a database, auth, Stripe/Razorpay billing, transactional email, and
wiring the `localStorage` calls in `context/AppStateContext.jsx` to real
API calls. That guidance still applies unchanged — swap the `loadState` /
`persistState` functions in `lib/storage.js` for `fetch()` calls to your
API, and replace the local `plan` flag with a value returned by your
auth/billing backend.
