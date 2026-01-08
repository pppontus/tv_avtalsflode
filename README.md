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
2. `/area` – Välj elområde (om adress fylls senare)
3. `/plan` – Välj elavtal
4. `/confirm` – Bekräfta uppgifter (flödessteg)
5. `/success` – Bekräftelsesida
6. `/contact` – Kontakta oss (modal)
7. `/assist` – Vi hjälper dig att teckna

Root `/` redirects to the first step (`/address`).

## API calls per step (mocked)

These are logged to the Data Flow panel and `window.__flowLog`.

- Address
  - `searchAddress` (input: `{ query }`) → output: `{ addressLine, addressCity, area }`
- Plan
  - `getPlans` (input: `{ area }`) → output: `{ area, plans[] }`
- Confirm
  - `startBankId` (input: `{ method }`) → output: `{ status, orderRef, autoStartToken }`
  - `fetchBankIdProfile` (input: `{}`) → output: `{ contactName, contactPhone, contactEmail, addressLine, addressCity, area }`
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
# tv_avtalsflode
