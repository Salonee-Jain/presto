# Presto — Presentation Editor

A full-stack, browser-based presentation editor inspired by Google Slides and PowerPoint. Create slide decks with text, images, YouTube videos, and syntax-highlighted code blocks — then present them in a fullscreen slideshow.

## Features

- **Auth** — Register / login with JWT-based sessions.
- **Dashboard** — Create, rename, delete, and open presentations. Each deck shows a thumbnail card.
- **Slide editor**
  - Office-style **ribbon toolbar** (Insert tab) for adding text, pictures (upload or URL), videos, and code blocks.
  - **Drag & resize** any element on a 16:9 slide canvas.
  - **Layout presets** — Blank, Title, Title & Subtitle, Title & Body, Two Columns, Section, Caption.
  - **Left filmstrip** — slide thumbnails with layout labels; click to select, dropdown to add a new slide from a layout.
  - **Speaker notes** — per-slide notes panel below the canvas.
- **Slideshow / Present mode**
  - Launch from the current slide or from the beginning.
  - Navigate with **← → ↑ ↓**, **Space**, **PageUp/PageDown**; press **Esc** to exit.
  - Optional **speaker notes** overlay (toggle in slideshow options).
- **Keyboard navigation** — arrow keys change slides in both the editor and presenter (skipped when typing in notes or other inputs).

## Tech stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, MUI 6, React Router 6 |
| Backend | Express 4, JWT auth, JSON file store |
| Testing | Vitest + Testing Library (frontend), Jest + Supertest (backend) |

## Getting started

### Prerequisites

- **Node.js** ≥ 18 (see `.nvmrc`)
- **npm**

### Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Run locally

```bash
# Terminal 1 — backend (port 5005)
cd backend
npm start

# Terminal 2 — frontend (port 3000)
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

### Run tests

```bash
# Frontend
cd frontend
npm test

# Backend
cd backend
npm test
```

### Build for production

```bash
cd frontend
npm run build     # outputs to frontend/dist/
```

## Project structure

```
presto/
├── backend/
│   ├── api/
│   │   ├── index.js          # Express app entry point
│   │   ├── service.js        # Auth & store logic
│   │   └── error.js          # Error helper
│   ├── swagger.json           # API documentation
│   ├── test/                  # Jest tests
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── EditorHeader.jsx
│   │   │   ├── SlideFilmstrip.jsx
│   │   │   ├── InsertToolbar.jsx
│   │   │   ├── SlideElementContent.jsx
│   │   │   ├── SlideshowOverlay.jsx
│   │   │   ├── Dialogs.jsx
│   │   │   └── ...
│   │   ├── page/              # Route-level pages
│   │   │   ├── Landing.jsx
│   │   │   ├── login.jsx
│   │   │   ├── register.jsx
│   │   │   ├── Dashbaord.jsx
│   │   │   └── Presentation.jsx
│   │   ├── slideLayouts.js    # Layout presets
│   │   ├── theme.js           # MUI theme
│   │   ├── App.jsx            # Router
│   │   └── main.jsx           # Entry point
│   ├── index.html
│   └── package.json
└── README.md
```

## API

The backend exposes a RESTful API documented in `backend/swagger.json`. Run the backend and visit **http://localhost:5005/docs** for the Swagger UI.

## License

ISC
