# TaskFlow — Personal Task Manager

A full-stack task management app built with React (Vite + TypeScript) on the frontend and Node.js (Express + TypeScript) on the backend. Users can create, view, edit, delete, and filter tasks — with persistence across server restarts via a JSON file store.

**Exercise chosen:** Exercise 1 — Personal Task Manager

---

## Live Demo

> _Add your deployed links here after deployment_

- **Frontend:** https://your-app.netlify.app
- **Backend:** https://your-api.onrender.com

---

## Tech Stack

| Layer      | Choice                        | Why                                                                 |
| ---------- | ----------------------------- | ------------------------------------------------------------------- |
| Frontend   | React + Vite + TypeScript     | Fast dev server, modern React with hooks, type safety               |
| Backend    | Node.js + Express + TypeScript | Minimal, easy to understand, industry standard                     |
| Storage    | JSON file (`data/tasks.json`) | Zero setup, persists across restarts, easy to inspect               |
| Styling    | Tailwind CSS                  | Utility-first, responsive out of the box, no CSS files to maintain |
| Tests      | Vitest + Supertest            | Lightweight, fast, great TypeScript support                         |

---

## How to Run Locally

> Assumes you have **Node.js 18+** installed. Nothing else needed.

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### 2. Start the backend

```bash
cd server
npm install
npm run dev
```

Server runs at **http://localhost:5000**

### 3. Start the frontend (new terminal)

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Frontend runs at **http://localhost:5173**

### 4. Run tests

```bash
cd server
npm test
```

---

## API Documentation

Base URL: `http://localhost:5000/api`

### GET `/tasks`

Returns all tasks sorted by creation date (newest first).

**Query params:**
- `search` (optional) — filter by title keyword

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "title": "Buy groceries",
    "description": "Milk and eggs",
    "dueDate": "2025-06-15",
    "completed": false,
    "createdAt": "2025-06-08T10:00:00.000Z"
  }
]
```

---

### POST `/tasks`

Create a new task.

**Request body:**
```json
{
  "title": "Buy groceries",       // required
  "description": "Milk and eggs", // optional
  "dueDate": "2025-06-15"         // optional, ISO date string
}
```

**Response:** `201 Created` — the created task object

**Error:** `400 Bad Request` if title is missing

---

### PUT `/tasks/:id`

Update a task's title, description, or due date.

**Request body:** (all fields optional)
```json
{
  "title": "Updated title",
  "description": "Updated desc",
  "dueDate": "2025-07-01"
}
```

**Response:** `200 OK` — updated task object  
**Error:** `404 Not Found` if task doesn't exist

---

### PATCH `/tasks/:id/toggle`

Toggle a task's `completed` status.

**Response:** `200 OK` — updated task object  
**Error:** `404 Not Found`

---

### DELETE `/tasks/:id`

Delete a task permanently.

**Response:** `200 OK`
```json
{ "message": "Task deleted", "task": { ...deletedTask } }
```
**Error:** `404 Not Found`

---

### GET `/health`

Health check endpoint.

**Response:** `200 OK` — `{ "status": "ok" }`

---

## Project Structure

```
task-manager/
├── client/                       # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddTaskForm.tsx   # Form to create new tasks
│   │   │   ├── TaskCard.tsx      # Single task with edit/delete/toggle
│   │   │   ├── FilterBar.tsx     # All / Active / Completed tabs
│   │   │   ├── SearchBar.tsx     # Search input with debounce
│   │   │   └── EmptyState.tsx    # Empty list UI
│   │   ├── hooks/
│   │   │   └── useTasks.ts       # All state + API logic in one hook
│   │   ├── types/
│   │   │   └── task.ts           # Task interface
│   │   ├── utils/
│   │   │   ├── api.ts            # Fetch wrapper for all endpoints
│   │   │   └── date.ts           # Date formatting + overdue check
│   │   ├── App.tsx               # Root component
│   │   └── main.tsx              # Entry point
│   └── .env.example
│
├── server/                       # Express backend
│   ├── src/
│   │   ├── controllers/
│   │   │   └── taskController.ts # Business logic for each endpoint
│   │   ├── routes/
│   │   │   └── tasks.ts          # Route definitions
│   │   ├── storage/
│   │   │   └── fileStore.ts      # Read/write tasks.json
│   │   ├── types/
│   │   │   └── task.ts           # Task + input type definitions
│   │   └── index.ts              # Express app setup + server start
│   ├── tests/
│   │   └── tasks.test.ts         # Integration + unit tests
│   └── data/
│       └── tasks.json            # Auto-created on first run (gitignored)
│
├── .gitignore
└── README.md
```

---

## What Works

- ✅ Create tasks with title (required), description, and due date
- ✅ View all tasks sorted newest first
- ✅ Toggle tasks complete / incomplete
- ✅ Edit task inline (title, description, due date)
- ✅ Delete with confirmation prompt
- ✅ Filter by All / Active / Completed
- ✅ Active and completed count display
- ✅ Overdue tasks highlighted in red
- ✅ Empty state UI for each filter/search scenario
- ✅ Search tasks by title (with 300ms debounce)
- ✅ Tasks persist across server restarts (JSON file)
- ✅ Loading skeleton UI
- ✅ Error state if server is unreachable
- ✅ Mobile responsive

---

## Next Steps

Given more time, here's what I'd add:

1. **Drag-and-drop reordering** — using `@dnd-kit/core` to manually reorder tasks
2. **Authentication** — even a simple username/password with JWT would make this multi-user
3. **SQLite storage** — replace the JSON file with `better-sqlite3` for proper querying, sorting, and concurrent safety
4. **More test coverage** — test the PUT endpoint and edge cases like empty strings
5. **Optimistic UI updates** — update the UI instantly on toggle/delete without waiting for the server response, then rollback on error
6. **Task priorities** — low / medium / high with colour coding
7. **Due date reminders** — a simple notification or email via a cron job
