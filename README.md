# SHIYAMALA V — Professional Resume & Digital Portfolio

An interactive, print-ready resume and portfolio application separated into dedicated **`frontend/`** and **`backend/`** folders for clear organization.

## Project Structure

```text
portfolio/
├── package.json                  # Workspace scripts to run frontend + backend together
├── scripts/
│   └── dev.mjs                   # Starts both backend and frontend dev servers
├── frontend/                     # React 19 + TypeScript + Vite UI
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts            # Proxies /api requests to backend (port 5000)
│   └── src/
│       ├── api/portfolioApi.ts   # API client with graceful offline fallback
│       ├── components/           # Resume & portfolio UI sections
│       ├── data/profile.ts       # Fallback resume data & TypeScript interfaces
│       ├── utils/imageStorage.ts # Client-side image resize & Data URL helper
│       ├── App.tsx
│       └── App.css
└── backend/                      # Node.js REST API & JSON storage
    ├── package.json
    ├── server.js                 # HTTP API server (default port 5000)
    ├── routes/api.js             # /api/health, /api/profile, /api/photo, /api/gallery
    ├── utils/store.js            # File-based JSON persistence
    └── data/
        └── profile.json          # Resume & portfolio data served by the API
```

## Getting Started

Run from `d:\Portfolio\portfolio`:

```powershell
# Install frontend dependencies (if needed)
npm run install:frontend

# Run BOTH frontend (http://localhost:5173) and backend (http://localhost:5000)
npm run dev

# Or run each folder separately:
npm run dev:backend
npm run dev:frontend

# Lint frontend & syntax-check backend
npm run lint

# Build frontend for production (outputs to frontend/dist)
npm run build
```

## Backend API Endpoints

- `GET /api/health` — Backend health check
- `GET /api/profile` — Returns resume/profile JSON
- `GET /api/photo` / `PUT /api/photo` — Get or update the uploaded profile photo
- `GET /api/gallery` / `POST /api/gallery` — List or add project/certificate gallery images
- `PATCH /api/gallery/:id` / `DELETE /api/gallery/:id` — Update caption or delete a gallery image
