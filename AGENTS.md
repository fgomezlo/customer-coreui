# AGENTS.md

## Project snapshot

This repository is an Angular 21 admin UI built on CoreUI. The app uses standalone components, lazy-loaded route trees, and a service-oriented data layer.

- Main entry points: [package.json](package.json), [src/app/app.routes.ts](src/app/app.routes.ts)
- Primary UI shell: [src/app/layout/default-layout/default-layout.component.ts](src/app/layout/default-layout/default-layout.component.ts)
- Page routes: [src/app/views/pages/routes.ts](src/app/views/pages/routes.ts)
- Example service state pattern: [src/app/services/customer.service.ts](src/app/services/customer.service.ts)
- Project overview: [README.md](README.md)

## Working conventions

### Build and validation

Use the repo scripts from [package.json](package.json):

- `npm start` — run the Angular dev server with browser launch
- `npm run build` — production build
- `npm run watch` — development watch build
- `npm test` — run Angular tests

Note: `npm run build` runs `ng test --watch=false` first via `prebuild`.

### Angular architecture

- Route composition is centralized in [src/app/app.routes.ts](src/app/app.routes.ts).
- The top-level `''` shell loads the default layout, and feature areas are lazy-loaded through `loadChildren(...)`.
- Page-level routes are grouped by feature area under [src/app/views](src/app/views).
- New features should follow the same pattern: add a route entry, keep the UI under the relevant `views` folder, and prefer lazy loading.

### Component conventions

- Components are standalone and usually declare their `imports` array directly in the component class.
- The project uses `templateUrl` and `styleUrls` for most visual components.
- Prefer existing CoreUI primitives from `@coreui/angular` instead of introducing custom wrappers.
- Keep components thin; move API/data behavior into services.

### Data and state conventions

- Services are provided in root with `@Injectable({ providedIn: 'root' })`.
- Prefer Angular `signal` state for lightweight app state when building new service APIs.
- Keep HTTP calls inside services, and expose small, component-friendly signals or methods.

### Environment and configuration

- Environment files live under [src/environments](src/environments).
- When adding public config, follow the existing pattern in [src/environments/environment.ts](src/environments/environment.ts) and the development counterpart.

## Practical guidance for AI agents

- Favor edits that match the project’s existing structure rather than introducing new architectural patterns.
- Reuse CoreUI layout and route conventions already present in the repo.
- When adding a new page, mirror the folder and route pattern found in [src/app/views/pages](src/app/views/pages).
- When touching navigation or auth-related flows, inspect [src/app/app.routes.ts](src/app/app.routes.ts) and the related page route file first.
- Preserve the current standalone-component style; avoid converting the project to NgModules unless strictly required.

## Useful reference files

- [README.md](README.md)
- [package.json](package.json)
- [src/app/app.routes.ts](src/app/app.routes.ts)
- [src/app/layout/default-layout/default-layout.component.ts](src/app/layout/default-layout/default-layout.component.ts)
- [src/app/services/customer.service.ts](src/app/services/customer.service.ts)
- [src/app/views/pages/routes.ts](src/app/views/pages/routes.ts)
