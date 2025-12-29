# Demo Cleanup Checklist (React SPA)

## 1. Planning & Setup

- [x] Confirm baseline stack: `Vite + React + React Router`.
- [x] Decide styling approach: Tailwind vs CSS modules.
- [x] Agree on final flow order with stakeholders.

## 2. Repo Structure

- [x] Create `src/pages`, `src/components`, `src/state`, `src/api`, `src/styles`.
- [x] Remove legacy static HTML exports and screen assets.
- [x] Add `README.md` with run/build instructions and edit guide.

## 3. UI & Layout

- [x] Build shared layout (app shell, top bar, footer actions).
- [x] Convert each screen into a React page component.
- [x] Add reusable UI components (buttons, cards, form rows).
- [x] Centralize design tokens in `src/styles/tokens.css`.

## 4. State & Data Model

- [x] Define a single `flowState` data model for all pages.
- [x] Implement global state (Context or Zustand).
- [x] Replace hardcoded content with data bindings.

## 5. Routing (SPA)

- [x] Add routes: `/address`, `/plan`, `/bankid`, `/confirm`, `/contact`, `/assist`.
- [x] Merge “Bekräfta uppgifter” into one page with internal view state.
- [x] Add next/back navigation handling.

## 6. Mock API + Data Flow Visualization

- [x] List required API calls per step (inputs/outputs).
- [x] Create mock API layer in `src/api/mock.ts`.
- [x] Log each call (request/response) in app state.
- [x] Add a “Data Flow” panel to visualize calls in real time.
- [x] Export log to `window.__flowLog` for handoff.

## 7. Stakeholder Review

- [x] Build static demo (`npm run build`) for review.
- [ ] Collect feedback on copy, fields, and flow order (pending stakeholder input).
- [ ] Iterate UI/content before developer handoff (pending feedback).

## 8. Cleanup

- [x] Remove build artifacts and local dependency directories from the repo.

## 9. Tooling

- [x] Add tsconfig plus lint/format/typecheck scripts.
