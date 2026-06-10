# TaskFlow — Personal Task Manager

A full-stack task management app built with React (Vite + TypeScript) on the frontend and Node.js (Express + TypeScript) on the backend. You can create, view, edit, delete, and filter tasks — and everything persists across server restarts via a JSON file.

---

## Live Demo

- Frontend: https://taskmanager-18.netlify.app
- Backend: https://task-manager-api-vazy.onrender.com/api

---

## Tech Stack

- Frontend: React + Vite + TypeScript
- Backend: Node.js + Express + TypeScript
- Storage: JSON file (data/tasks.json)
- Styling: Tailwind CSS
- Tests: Vitest + Supertest

---

## How to Run Locally

Requires Node.js 18+.

**Clone the repo**
```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

**Start the backend**
```bash
cd server
npm install
npm run dev
```
Runs at http://localhost:5000

**Start the frontend** (new terminal)
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Runs at http://localhost:5173

**Run tests**
```bash
cd server
npm test
```

---

## API

Base URL: `http://localhost:5000/api`

`GET /tasks` — returns all tasks, sorted newest first. Accepts optional `search` query param to filter by title.

`POST /tasks` — create a new task. `title` is required, `description` and `dueDate` are optional.

`PUT /tasks/:id` — update a task's title, description, or due date.

`PATCH /tasks/:id/toggle` — toggle completed status.

`DELETE /tasks/:id` — delete a task permanently.

`GET /health` — health check, returns `{ "status": "ok" }`.

---

## Features

- Create tasks with title, description, and due date
- View all tasks sorted newest first
- Toggle tasks complete / incomplete
- Edit tasks inline
- Delete with confirmation
- Filter by All / Active / Completed
- Search by title (300ms debounce)
- Overdue tasks highlighted in red
- Tasks persist across server restarts
- Loading skeletons and error states
- Mobile responsive

---

## What I'd Add Next

1. Drag-and-drop reordering with @dnd-kit/core
2. Auth — simple JWT-based login to make it multi-user
3. SQLite instead of JSON file for better querying and concurrency
4. More test coverage — PUT endpoint and edge cases
5. Optimistic UI updates on toggle/delete
6. Task priorities — low / medium / high with colour coding
7. Due date reminders via a cron job