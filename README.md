.\# Smart Timetable and Room Optimizer

Frontend-only prototype for the Bangalore Institute of Technology AI & ML department. It provides role-based Admin, Faculty and Student demo workspaces using realistic mock data and a replaceable FastAPI-ready REST service layer.

## Setup

Windows PowerShell:

```powershell
.\scripts\setup.ps1
.\.venv\Scripts\Activate.ps1
cd frontend
npm run dev
```

macOS/Linux:

```bash
./scripts/setup.sh
source .venv/bin/activate
cd frontend
npm run dev
```

The Vite URL printed in the terminal normally opens the app. Every Node/npm/Python command should run after activating `.venv`.

## Features

- Mock login with Admin, Faculty and Student permissions persisted in local storage.
- Dashboard, data management, optimization walkthrough, timetable with deliberate conflict examples, analytics, notifications and theme/profile settings.
- Deterministic course colours, responsive sidebar layout, dark mode, print action, and mock REST services.
- Seed data: 15 faculty, 25-course-compatible schedule data, six sections, 16 rooms/labs and Monday–Saturday slots.

## Structure

```
frontend/src/app         application composition (kept in App.jsx for this demo)
frontend/src/components  reusable UI area (ready for extraction)
frontend/src/context     auth/theme state
frontend/src/mocks       seed data
frontend/src/services    API client and resource services
backend                  reserved for FastAPI
docs/API_CONTRACT.md     backend integration contract
scripts                  repeatable environment setup
```

## Backend phase

Implement the endpoints in `docs/API_CONTRACT.md`, then set `VITE_USE_MOCKS=false` and configure `VITE_API_BASE_URL`. Authentication, persistent CRUD, file-upload parsing, actual scheduling optimization, PDF/Excel export wiring, and server-side validation remain backend-phase work.
