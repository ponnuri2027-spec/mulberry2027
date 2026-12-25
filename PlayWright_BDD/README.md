# Playwright BDD

BDD browser tests built with Cucumber.js, TypeScript, and Playwright.

## Requirements

- Node.js 18 or newer
- npm

## Install

```powershell
npm install
npx playwright install chromium
```

## Run

```powershell
npm test
npm run typecheck
```

The starter feature uses a local `data:` page, so it does not need a running
application or an external network connection. Add `.feature` files under
`features/` and matching step definitions under `features/step_definitions/`.
Each scenario gets its own browser and page; shared setup and teardown are in
`features/support/hooks.ts`.
