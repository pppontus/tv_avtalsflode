# Elavtal Demo (React SPA)

## Quick start

- Install dependencies: `npm install`
- Run dev server: `npm run dev`
- Build static demo: `npm run build`
- Preview build: `npm run preview`
- Lint: `npm run lint`
- Format: `npm run format`
- Typecheck: `npm run typecheck`

## Flow overview

Default flow order:

1. `/address` – Var ska du ha el?
2. `/plan` – Välj elavtal
3. `/bankid` – BankID start + signering (internal step state)
4. `/confirm` – Bekräfta uppgifter (internal view state)
5. `/success` – Bekräftelsesida
6. `/contact` – Kontakta oss (modal)
7. `/assist` – Vi hjälper dig att teckna

Launcher lives at `/` with quick links.

## API calls per step (mocked)

These are logged to the Data Flow panel and `window.__flowLog`.

- Address
  - `searchAddress` (input: `{ query }`) → output: `{ addressLine, addressCity, area }`
- Plan
  - `getPlans` (input: `{ area }`) → output: `{ area, plans[] }`
- BankID
  - `startBankId` (input: `{ method }`) → output: `{ status, orderRef, autoStartToken }`
  - `confirmBankId` (input: `{ orderRef }`) → output: `{ status }`
- Confirm
  - `fetchFacility` (input: `{}`) → output: `{ facilityId, status }`
  - `submitAgreement` (input: `{ payload }`) → output: `{ status, agreementId }`
- Contact / Assist
  - `submitContact` (input: `{ name, phone, email }`) → output: `{ status, caseId }`
  - `requestCallback` (input: `{ name, phone, email }`) → output: `{ status, caseId }`

## Project structure

- `src/pages` – React pages per screen
- `src/components` – Shared UI components, layout, and data flow panel
- `src/state` – Global flow state model + context
- `src/api/mock.ts` – Mock API layer
- `src/styles` – Tokens + global Tailwind styles

## Editing notes

- Tailwind is used for UI; keep existing class names when possible.
- Shared layout: `AppShell`, `TopBar`, `FooterActions`.
- Mocked data is stored in `flowState` and persisted in `localStorage`.
