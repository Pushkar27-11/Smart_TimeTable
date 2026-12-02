# Project Handover: Smart Timetable and Room Optimizer

## 1. Project overview

**Project:** Smart Timetable and Room Optimizer

**Purpose:** This is a frontend-only prototype for the Bangalore Institute of Technology (BIT), AI & ML department. It presents a role-aware interface for inspecting and managing a class timetable. The current seeded scenario is **5th Semester, Section A, Class 717**.

**Problem and approach:** College timetable information is commonly maintained in static sheets, which are difficult to filter by user role, room, or faculty member. This application turns that information into an interactive React UI. It currently uses local mock data, but the service layer and [API contract](docs/API_CONTRACT.md) establish the intended FastAPI REST interface for a later backend.

**Current functionality verified from source:**

- Mock login for Admin, Faculty, and Student roles; the session and selected managed class are stored in browser `localStorage`.
- Admin account: Dr. Manjunatha P B. Student account: Pushkar A.
- Faculty login includes a dropdown with the seeded faculty names.
- Admin/Faculty managed-class selector defaults to `5th Semester · Section A · Class 717`.
- Role-aware sidebar navigation: Admin sees data, generation, timetable, analytics, settings; Faculty/Student do not see the Admin-only data/generation/analytics links.
- Dashboard cards, notifications, dark-mode toggle, profile view, management-data tables, generator walkthrough, analytics placeholders, and print action.
- Class 717 timetable with day rows, period columns, tea/lunch break columns, empty unassigned cells, and a click-to-open detail drawer.
- Admin and Student see all scheduled entries in blue. Faculty sees only entries assigned to the logged-in faculty member, in green.
- Mock data contains Class 717 courses, faculty, rooms (`MB717`, `721A`, `721B`), Monday-Saturday slots, and the schedule.

**Development status:** The frontend is demonstrable but is not a production system. There is no application backend, database, real authentication, scheduling engine, server-side validation, or persistence.

## 2. Technology stack

### Frontend

The following installed versions were verified with `npm ls --depth=0`. `frontend/package.json` uses compatible (`^`) version ranges, so a fresh install may resolve a newer compatible patch/minor version.

- React `19.3.1` and React DOM `19.3.1`
- Vite `8.3.8` with `@vitejs/plugin-react` `6.3.0`
- JavaScript/JSX (not TypeScript)
- React Router DOM `7.18.5`
- Tailwind CSS `4.3.5` plus `@tailwindcss/vite` `4.3.5`; most custom page styling is currently plain CSS.
- Lucide React `1.72.0` for icons
- Oxlint `1.93.0` for linting
- Installed lint/build support: `@eslint/js 10.0.1`, `eslint 10.14.0`, `eslint-plugin-react-hooks 7.1.1`, `eslint-plugin-react-refresh 0.5.7`, `globals 17.14.0`, `@types/react 19.3.0`, and `@types/react-dom 19.3.0`. The project is JavaScript, so the `@types/*` packages are currently not used by TypeScript source.

### Declared dependencies not currently wired into the visible feature code

- `recharts` `3.10.1`
- `clsx` `2.1.1`
- `jspdf` `4.2.1` and `jspdf-autotable` `5.0.9`
- `xlsx` `0.18.5`

These are installed in `frontend/package.json`, but the current source does not import them. The existing Print button calls `window.print()`; PDF/Excel export is not implemented.

### Backend, database, and integrations

- **Backend:** none. `backend/` contains only `.gitkeep`.
- **Database/storage:** none.
- **HTTP layer:** `frontend/src/services/api.js` uses `fetch` only when mocks are disabled.
- **Planned backend:** FastAPI-compatible REST API described in [docs/API_CONTRACT.md](docs/API_CONTRACT.md).
- **Mock mode:** enabled by default through `VITE_USE_MOCKS=true`.

### Tooling

- Python virtual environment plus `nodeenv==1.12.0` is used to place Node/npm in `.venv`.
- The local development environment previously used Python 3.13 and Node supplied by `nodeenv`; neither Python nor Node versions are pinned in a project version file.

## 3. Architecture

### Overall design

The app is a single-page React application. `main.jsx` mounts `App`, which wraps the view tree in `AppProvider` and uses `BrowserRouter` for navigation. The current implementation directly imports mock data into UI components for most displayed content. It has a small, replaceable REST service abstraction for the eventual backend.

```text
Browser
  └─ React/Vite frontend
       ├─ AppContext: mock session + theme state in localStorage
       ├─ App.jsx: routes, layout, all current page components
       ├─ mocks/data.js: Class 717 source data and timetable
       └─ services/
            ├─ api.js: mock-or-fetch request switch
            └─ resources.js: planned resource API methods

Future (not implemented)
  React service calls ──> FastAPI /api endpoints ──> database
```

### Data flow

1. `Login` creates a mock user object and stores it through `AppContext`.
2. `AppContext` persists the user and theme state under browser local-storage keys `sto-user` and `sto-dark`.
3. `App.jsx` imports courses, faculty, rooms, sections, notifications, timetable entries, days, and slots from `mocks/data.js`.
4. `Timetable` filters the imported entries by `user.role`; for Faculty it also compares `entry.faculty` with `user.name`.
5. `services/api.js` returns a delayed clone of mock data while `VITE_USE_MOCKS` is not exactly `false`. When disabled, it fetches `${VITE_API_BASE_URL}${path}`.

### Important components and responsibilities

| Component/file | Responsibility |
|---|---|
| `frontend/src/main.jsx` | React entry point and Strict Mode mount. |
| `frontend/src/App.jsx` | Main application logic: login, shell, route pages, dashboard, data table, generator UI, timetable, analytics, settings. This is currently a deliberately compact single file. |
| `frontend/src/context/AppContext.jsx` | Mock user/session, managed-class updates, logout, and dark-mode state. |
| `frontend/src/mocks/data.js` | Authoritative current frontend seed data: Class 717 courses, faculty, rooms, time slots, and sparse timetable entries. |
| `frontend/src/services/api.js` | Base URL lookup, mock switch, simulated 350 ms latency, and real `fetch` fallback. |
| `frontend/src/services/resources.js` | Resource-shaped APIs for courses, faculty, sections, rooms, time slots, timetable, and notifications. Its mock create/update/delete results do not mutate the exported seed arrays. |
| `frontend/src/timetable.css` | Table-oriented timetable layout and print styles. |
| `frontend/src/timetable-role-colors.css` | Blue Admin/Student and green Faculty timetable styles. |

### Repository structure

```text
smart-timetable-optimizer/
├─ .venv/                         # local Python/Node environment; ignored by Git
├─ backend/
│  └─ .gitkeep                    # backend is not implemented
├─ docs/
│  └─ API_CONTRACT.md             # planned FastAPI REST contract
├─ frontend/
│  ├─ .env.example                # mock-mode and API base URL example
│  ├─ package.json                # frontend scripts and dependencies
│  ├─ vite.config.js              # Vite React configuration and @ alias
│  └─ src/
│     ├─ App.jsx                  # current application/page implementation
│     ├─ main.jsx                 # entry point
│     ├─ context/AppContext.jsx   # mock session/theme context
│     ├─ mocks/data.js            # Class 717 mock data
│     ├─ services/                # mock/REST service layer
│     ├─ timetable.css            # timetable table styling
│     └─ timetable-role-colors.css
├─ scripts/
│  ├─ setup.ps1                   # Windows setup
│  └─ setup.sh                    # macOS/Linux setup
├─ requirements-dev.txt           # nodeenv pin
├─ README.md                      # basic project setup notes
└─ HANDOFF.md                     # this document
```

## 4. Setup instructions

### Clone

The configured remote is:

```text
https://github.com/Pushkar27-11/Smart_TimeTable.git
```

```powershell
git clone https://github.com/Pushkar27-11/Smart_TimeTable.git
cd Smart_TimeTable
```

### Windows PowerShell

The repository provides this setup script:

```powershell
.\scripts\setup.ps1
.\.venv\Scripts\Activate.ps1
Copy-Item frontend\.env.example frontend\.env
cd frontend
npm run dev
```

The script creates `.venv` if missing, upgrades pip, installs `requirements-dev.txt`, runs `nodeenv -p --node=lts`, and runs `npm install` inside `frontend`.

### macOS/Linux

```bash
./scripts/setup.sh
source .venv/bin/activate
cp frontend/.env.example frontend/.env
cd frontend
npm run dev
```

### Environment configuration

`frontend/.env.example` contains:

```dotenv
VITE_API_BASE_URL=http://localhost:8000/api
VITE_USE_MOCKS=true
```

Keep `VITE_USE_MOCKS=true` for the current frontend-only project. No database setup is required in this mode. When implementing the backend, set `VITE_USE_MOCKS=false` and point `VITE_API_BASE_URL` at the running FastAPI API base.

### Build, lint, and preview

From `frontend/`, with the virtual environment activated:

```powershell
npm run build
npm run lint
npm run preview
```

There is no test script and no backend start command because no backend exists yet.

## 5. Implementation status

### Fully implemented in the current frontend

- Vite/React application bootstrap and local virtual-environment setup scripts.
- Mock login, role persistence, logout, dark mode, mobile sidebar navigation.
- Class 717 mock data and role-sensitive timetable rendering.
- Faculty selector and static managed-class selector.
- Timetable print action and detail drawer.
- Static dashboards and management/analytics/generator interfaces.
- API contract document and mock-or-fetch service abstraction.

### Partially implemented

| Area | Current state | Gap |
|---|---|---|
| Manage Data | Search and tabs render Course, Faculty, and Room rows. | Add/Edit buttons do not mutate data; Sections and Time Slots are not exposed in the UI; import, paging, sorting, validation, and confirmation dialogs are absent. |
| Services | Resource objects expose CRUD-shaped methods and a timetable generator/validator shape. | UI mostly bypasses those methods and imports mock data directly; mock create/update/delete responses are non-persistent; not all documented API endpoints have service functions. |
| Timetable | Class 717 layout, blank periods, role filtering, and print are implemented. | View mode buttons are static; no drag/drop/manual move, conflict handling, merged lab cells, PDF/Excel export, or actual validation. |
| Generator | Four-step visual workflow and delayed mock result. | No optimizer, streamed server logs, constraint persistence, or publication action. |
| Analytics | Static CSS bars/donut/chart placeholders. | `recharts` is not used and analytics is not based on computed or API data. |
| Notifications | Static notification list. | No bell interaction, unread update, or API wiring. |

### Not implemented

- FastAPI server and endpoints.
- Database schema, migrations, persistence, storage, and database operations.
- Real authentication/authorization and secure user accounts.
- Real scheduling/room optimization algorithm.
- Real CRUD mutation flow, file upload/CSV/Excel parsing, and export implementation.
- Automated tests, CI, deployment configuration, and production error monitoring.

### Known limitations and bugs

- Root `README.md` still describes the earlier mock dataset (15 faculty, 25 courses, six sections, and 16 rooms). This is stale; `frontend/src/mocks/data.js` is the actual current Class 717 source data.
- The timetable is manually encoded. It is not derived from an optimizer and must be edited carefully to keep `slots` and `schedule` consistent.
- The UI role model is a demo convenience, not access control. It hides Admin links from Faculty/Student navigation, but it does not use route guards; a user can manually browse to an Admin route. Backend authorization is required.
- Dashboard values and schedule cards are largely static. The dashboard renders the first entries from the schedule rather than calculating the current day, and the Faculty dashboard metrics are not derived from that faculty member's actual timetable.
- `timetableService.get()` requests the stale mock query `id=s3`, while the current mock data has one section with `id='s1'`. The UI does not currently call this method.
- The API contract and mock shape are not yet aligned: for example the contract describes course `credits`/`weeklyHours` and timeslot objects, while current course mocks use `hours` and current slots are two-element arrays.
- The current `App.jsx` contains all page components on a small number of very long lines. It is difficult to maintain and should be split into feature components.
- The existing lint command completes with a `react/only-export-components` warning from `AppContext.jsx`; it is not currently a lint failure.
- UI copy contains some encoding artifacts in source/display output (for example, some punctuation rendered as `Â·`/`â€“`). Normalize files as UTF-8 when refactoring.
- `App.css`, the Vite template assets, and `frontend/README.md` are present but are not central to the current app. The latter remains the Vite template README.
- The dynamic class dropdown currently has one option only: Class 717 / 5th Semester A.

## 6. Important files

| File | What it does / next-developer notes |
|---|---|
| `frontend/src/App.jsx` | Main application logic. It contains routes and every visible page. Refactor this first before adding substantial functionality. |
| `frontend/src/mocks/data.js` | Edit this to change Class 717 courses, faculty, rooms, slots, or timetable entries in mock mode. `schedule` contains only assigned periods; omitted entries render blank. |
| `frontend/src/context/AppContext.jsx` | Browser-only mock session/theme state. Replace or extend this when real auth is introduced. |
| `frontend/src/services/api.js` | The central mock-vs-real request switch. Do not disable mocks until the backend endpoints are available. |
| `frontend/src/services/resources.js` | Planned resource endpoint wrappers. Expand this alongside FastAPI implementation and migrate UI reads/writes to it. |
| `frontend/src/index.css` | Global dashboard, layout, responsive-navigation, and general control styles. |
| `frontend/.env.example` | Non-secret frontend defaults. Copy it to `frontend/.env` locally; do not commit secrets. |
| `frontend/vite.config.js` | React plugin and `@` → `src` alias. |
| `frontend/src/timetable.css` | Grid/table geometry, breaks, responsive overflow, and print layout. |
| `frontend/src/timetable-role-colors.css` | Role-dependent colour rules. |
| `docs/API_CONTRACT.md` | Starting point for backend API payloads. Reconcile it with actual frontend resource shapes before backend development. |
| `scripts/setup.ps1`, `scripts/setup.sh` | Reproducible environment setup. |
| `backend/.gitkeep` | Marker only; there are no backend/database operations anywhere in the current repository. |

## 7. Pending tasks and roadmap

### High priority

1. Implement a FastAPI backend under `backend/`, starting from `docs/API_CONTRACT.md`.
2. Design and migrate a database for users, faculty, courses, sections, rooms, time slots, timetable entries, and notifications.
3. Replace mock authentication/localStorage role selection in `frontend/src/context/AppContext.jsx` with real authenticated identity and backend authorization.
4. Add frontend route guards and enforce matching authorization on the backend; hidden navigation is not a permission boundary.
5. Reconcile and update `docs/API_CONTRACT.md`, `frontend/src/services/resources.js`, and `frontend/src/mocks/data.js` before locking the backend contract. In particular, resolve Course and Time Slot shape differences and the stale timetable section ID.
6. Migrate UI data access out of direct `mocks/data.js` imports in `frontend/src/App.jsx` into hooks/components that call `frontend/src/services/resources.js`.

### Medium priority

1. Split `frontend/src/App.jsx` into focused pages/components (auth, dashboard, data management, generator, timetable, analytics, settings).
2. Implement actual CRUD forms, client/server validation, delete confirmation, sections/time-slot management, and import preview. Ensure mutations persist instead of only returning mock response objects.
3. Implement API-driven timetable views by section/faculty/room, conflict validation, and timetable publication.
4. Implement a real generation/optimization service and map its result/log events to the generator screen.
5. Replace analytics placeholders with computed/API data and use the already-declared `recharts` dependency.
6. Correct stale root README counts and the unused template README/assets.

### Low priority

1. Implement PDF/XLSX export using the already-declared packages.
2. Improve visual accessibility and add automated responsive/browser tests.
3. Normalize encoding and format source files consistently.
4. Add CI to run `npm run build` and `npm run lint` on pull requests.
5. Add end-to-end tests after real API/authentication is available.

## 8. Git and collaboration

**Verified at inspection time (before adding this handover document):**

- Current branch: `main`
- Configured remote: `origin` → `https://github.com/Pushkar27-11/Smart_TimeTable.git`
- Latest commit: `1699e68b84679356d32765f53985d269e9779243` — `fix: show full faculty name in greeting`
- Latest commit author shown by Git: `Pushkar27-11`
- Latest commit date: `2026-12-02T21:08:11+05:30`
- Working tree: clean before this document was created.

After creation, `HANDOFF.md` is intentionally the only expected uncommitted file unless the next developer commits it. This document has **not** been pushed by this task.

Recommended workflow:

```powershell
git checkout main
git pull origin main
git checkout -b feature/<short-description>
# make focused changes
git add <files>
git commit -m "feat: <description>"
git push -u origin feature/<short-description>
```

Open a pull request into `main`; use review before merging. Avoid mixing mock-data corrections, backend work, and broad UI refactors in the same branch.

## 9. Important warnings

- Run Node/npm/Python commands only after activating `.venv`; the project setup intentionally uses `nodeenv` for isolated Node tooling.
- `scripts/setup.ps1` calls `python -m venv .venv`. Ensure a working Python interpreter is available on `PATH`; an unusable Windows Store alias can prevent setup.
- Install frontend dependencies with `npm install` in `frontend/` (or run the supplied setup script) before any `npm run` command.
- On Windows, PowerShell execution policy can block `setup.ps1`. If that occurs, run `Set-ExecutionPolicy -Scope Process Bypass` in the current PowerShell session, then rerun the script; do not change machine-wide policy solely for this project.
- Keep `VITE_USE_MOCKS=true` until matching backend endpoints are implemented. Turning it off now makes the UI attempt HTTP requests to `VITE_API_BASE_URL`, where no repository backend is available.
- Do not commit `.venv/`, `node_modules/`, `dist/`, or `.env`; these are covered by `.gitignore`.
- Do not place API keys, passwords, tokens, or database credentials in source, documentation, or committed `.env` files.
- Avoid modifying `mocks/data.js` without also considering `slots`, timetable layout assumptions in `App.jsx`, and the faculty-name matching used in the Faculty timetable filter.
- The CSS timetable has a minimum width and intentionally scrolls horizontally on small screens.

## 10. Instructions for the next developer

1. Clone the repository and use the supplied setup script. Copy `frontend/.env.example` to `frontend/.env`; keep mocks enabled so the current app remains usable.
2. Read `frontend/src/mocks/data.js` first. It is the authoritative current Class 717 dataset, not the stale aggregate counts in the root README.
3. Start the frontend with `npm run dev` from `frontend/`. Verify Admin, Student, and at least one Faculty timetable view; Faculty schedules should show only owned entries in green. Do not treat the hidden Admin navigation as a security control.
4. Commit `HANDOFF.md` if it is accepted by the team, then create a focused feature branch for further work.
5. Before backend work, reconcile the data model in `mocks/data.js`, `services/resources.js`, and `docs/API_CONTRACT.md`; then implement the FastAPI contract and database migrations together. Correct the current Course/Time Slot shape differences and stale timetable section ID first.
6. Migrate one feature at a time from direct mock imports to service-backed data fetching. Keep `VITE_USE_MOCKS` as a development fallback until endpoint coverage is complete.
7. Run `npm run build` and `npm run lint` before each pull request. Treat the existing AppContext lint warning as known technical debt and resolve it when the context module is refactored.
