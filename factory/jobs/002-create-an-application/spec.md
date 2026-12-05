# Create three-section airport driver queue application

> Issue #2: Create an application

## Summary
- Add package.json with React, react-router-dom, and Vite dev/build/test scripts.
- Add src/app entry point that boots the router and renders the shell.
- Add src/routes defining /user, /driver, /admin routes for the three sections.
- Add src/pages with placeholder views: UserPage, DriverPage, AdminPage (plus AdminLogin).
- Add src/components with a shared Layout/Nav shell reused by all sections.

## Context
This is the first application code in the repo. The worktree `.worktrees/002-create-an-application` is a fresh checkout of `origin/main` (commit 86ca7e1 "Install software factory") on branch `factory/002-create-an-application`. It contains only the factory tooling (`factory/`, `.claude/`) — there is no `src/`, no `package.json`, and no existing component or routing pattern to reuse.

Intake scope (binding): create a basic three-section application structure (User, Driver, Admin) with routing and placeholder views for the airport driver queue system. Risk: medium. Surfaces to touch: `src/app`, `src/components`, `src/pages`, `src/routes`, `package.json`.

There is no AGENTS.md/CLAUDE.md in the worktree and `factory/checks.sh` currently has no real checks (it exits 1 with a placeholder message), so acceptance criteria must be checkable by file inspection plus `npm install`/`npm run build` rather than an existing test runner.

## Requirements
1. `package.json` at the repo root declares React and react-router-dom as dependencies, Vite as the build tool, and scripts for `dev`, `build`, and `preview` (plus `test` if a runner is added).
2. `src/app/main.jsx` (or equivalent entry) boots the app: creates the React root, wraps it in a BrowserRouter, and renders the App shell.
3. `src/routes/` exports a route configuration with at least three public routes: `/user` (User section), `/driver` (Driver section), `/admin` (Admin section), plus an `/admin/login` admin login route.
4. `src/pages/` contains placeholder view components: `UserPage`, `DriverPage`, `AdminPage`, and `AdminLoginPage`. Each renders a heading or text that identifies its section so it is visually distinguishable.
5. `src/components/` contains a shared shell component (e.g. `Layout` or `Nav`) reused by the section pages so the three sections share a consistent container.
6. `npm install` succeeds from the repo root.
7. `npm run build` succeeds from the repo root and emits static assets.

## Acceptance criteria
1. `package.json` exists and contains `react`, `react-dom`, `react-router-dom`, and `vite`; running `npm install` in the repo root completes without error.
   - Verify: `ls package.json && grep -E '"react"|"react-dom"|"react-router-dom"|"vite"' package.json && npm install`
2. `src/app/main.jsx` exists, imports `createRoot` from `react-dom/client`, imports `BrowserRouter` from `react-router-dom`, and renders an `App` component.
   - Verify: `test -f src/app/main.jsx && grep -n "createRoot\|BrowserRouter\|App" src/app/main.jsx`
3. `src/routes/` exports routes for `/user`, `/driver`, `/admin`, and `/admin/login`.
   - Verify: `ls src/routes && grep -rnE '"/user"|"/driver"|"/admin"|"/admin/login"' src/routes`
4. `src/pages/UserPage.jsx`, `src/pages/DriverPage.jsx`, `src/pages/AdminPage.jsx`, and `src/pages/AdminLoginPage.jsx` each exist and render text identifying their section ("User", "Driver", "Admin", "Admin Login").
   - Verify: `ls src/pages && grep -rn "User\|Driver\|Admin\|Login" src/pages`
5. `src/components/` contains a shared shell component (e.g. `Layout.jsx` or `Nav.jsx`) that is imported by at least one page in `src/pages`.
   - Verify: `ls src/components && grep -rn "Layout\|Nav" src/pages`
6. `npm run build` completes without error and produces a `dist` (or configured output) directory.
   - Verify: `npm run build && test -d dist`

## Out of scope
- Real authentication, driver queue state, booking persistence, or any backend API.
- Stripe/payments, maps, real-time sockets, notifications, or email.
- Polished UX beyond basic placeholder design (the issue says "basic design and UX"; this step is section creation and render-to-view only).
- User registration, driver sign-up, or admin credential storage.
- Any change to `factory/checks.sh` or `factory/config.json` (protected paths — the gate fails on these).

## Assumptions
- Tech stack is Vite + React + react-router-dom, since the repo has no existing frontend pattern and these surfaces imply a client-side SPA. Reason: minimal, standard, and matches the listed surfaces.
- Placeholder views render static identifying text only; no interactivity or queue logic is implemented in this job. Reason: intake scope limits this to structure, routing, and placeholder views.
- No test runner is added in this job because none exists and checks.sh is a placeholder; acceptance is verified via install/build and file checks. Reason: keep the change minimal; tests can be added in a later job once checks.sh is wired.