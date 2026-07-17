# Device Incident Console

Angular 18 application for managing hardware devices, components and incidents with local persistence.

## Requirements

- Node.js 20 LTS
- npm 10

## Run locally

```bash
npm install
npm start
```

## Production build

```bash
npm run build
```

The application uses localStorage and does not require an API.

## Project structure

```text
src/app/
├── domain/          # Business models, rules and repository contracts
├── application/     # Shared application state and use-case coordination
├── infrastructure/  # Mock data and local repository implementations
└── presentation/    # Standalone pages, layout and shared UI components
```

The data flow is intentionally small and predictable:

1. `App` loads data once through `OperationsStore`.
2. The store reads from repository contracts provided in `app.config.ts`.
3. Pages read signals and computed values from the store.
4. Incident actions are persisted to `localStorage` by `LocalIncidentRepository`.

Routes are declared in `app.routes.ts`. List pages own their filters, while detail
pages receive the route `id` through Angular component input binding.
