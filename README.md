# Student Hub

Monorepo-style layout that separates backend and frontend code.

Structure
- `backend/` — Node.js + Express API (server, controllers, models, routes)
- `frontend/` — Vite + React app
- `postman/` — Postman collection

Quick start
1. Backend: install and run from the repo root

```bash
npm --prefix backend install
npm run dev:backend
```

2. Frontend: install and run from the repo root

```bash
npm --prefix frontend install
npm run dev:frontend
```

Helper scripts (root)

```bash
npm run dev:backend     # run backend dev server (nodemon)
npm run dev:frontend    # run frontend dev server (vite)
npm run build:frontend  # build frontend
npm run start:backend   # start backend (production)
npm run smoke           # run backend smoke tests
```

Environment
- Copy `backend/.env.example` → `backend/.env` and set `MONGO_URI`, `JWT_SECRET` and `PORT`.
- Copy `frontend/.env.example` → `frontend/.env` and set `VITE_API_URL` if needed.

Notes
- Backend scripts, dependencies and tests are now under `backend/package.json`.
- Frontend remains in `frontend/` and is unchanged.
