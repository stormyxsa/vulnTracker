# VulnTracker — Full‑Stack Security Findings Tracker

A resume‑ready full‑stack app you can run locally or deploy. It demonstrates:
- User registration & JWT login
- Protected CRUD (Projects, Findings)
- Role-ready structure (scoped for simplicity)
- React + Vite + Tailwind UI
- FastAPI + SQLAlchemy backend with CORS
- Dockerized Postgres, Backend, Frontend

## Quickstart

```bash
# 1) Unzip, then:
cp .env.example .env

# 2) Edit `.env` (at least JWT secret)

# 3) Build & run:
docker compose up --build
```

Backend: http://localhost:8000 (docs at /docs)  
Frontend: http://localhost:5173

## Default Admin (optional)
You can register a user via the frontend or use the API docs to create one.

## Tech

- Backend: FastAPI, SQLAlchemy, Pydantic, python-jose, passlib[bcrypt]
- DB: Postgres
- Frontend: React, Vite, Tailwind

## Project Structure

```
vulntracker/
  backend/
    app/
      api/
        auth.py
        projects.py
        findings.py
        users.py
      core/config.py
      database.py
      deps.py
      models.py
      schemas.py
      security.py
      main.py
    Dockerfile
    requirements.txt
  frontend/
    index.html
    package.json
    vite.config.js
    postcss.config.js
    tailwind.config.js
    src/
      main.jsx
      App.jsx
      api.js
      auth.jsx
      components/
        Navbar.jsx
        ProtectedRoute.jsx
        ProjectCard.jsx
      pages/
        Login.jsx
        Register.jsx
        Dashboard.jsx
        Projects.jsx
        ProjectDetail.jsx
        NewFinding.jsx
    Dockerfile
  docker-compose.yml
  .env.example
```

## Notes

- For demo: tables auto‑create on startup (no Alembic).
- For a production resume line, mention:
  - JWT auth, role‑extensible guards, modular routers, and Dockerized infra
  - Clean UI with protected routes and optimistic updates
  - Typed models & schemas, CORS, and 12‑factor config via `.env`
```
