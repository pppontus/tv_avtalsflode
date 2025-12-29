# Repository Guidelines

## Project Structure & Module Organization

- `index.html` is the Vite entry for the React SPA demo.
- `src/pages` holds one React page per screen.
- `src/components` contains shared UI and layout components.
- `src/state` stores the global flow state model + context.
- `src/api/mock.ts` contains the mock API layer.
- `src/styles` holds tokens and global Tailwind styles.
- Planning tasks are tracked in `TODO.md`.

## Build, Test, and Development Commands

- Install dependencies: `npm install`
- Run dev server: `npm run dev`
- Build the static demo: `npm run build`
- Preview the build: `npm run preview`
- Lint: `npm run lint`
- Format: `npm run format`
- Typecheck: `npm run typecheck`

## Coding Style & Naming Conventions

- JSX/JS: 2-space indentation, use `const`/`let`, avoid one-letter variable names.
- Tailwind: preserve existing class names when editing.
- New screens should be added under `src/pages` and wired in `src/App.jsx`.

## Testing Guidelines

- No automated tests are configured yet.
- If tests are added later, document them here and include run commands.

## Commit & Pull Request Guidelines

- No git history is present in this repo; use Conventional Commits for clarity:
  - `feat: add plan selection routing`
  - `chore: tidy demo assets`
- PRs should include:
  - Summary of screens changed
  - Links or screenshots of the updated flow

## Security & Configuration Tips

- Do not connect to real APIs in this demo.
- Keep mock data in `src/api/mock.ts` and `src/state`.

## Agent-Specific Instructions

- Keep changes minimal and focused on the demo flow.
- Update `TODO.md` when completing major steps.
