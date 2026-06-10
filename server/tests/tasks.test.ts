import { describe, it, expect, beforeEach, vi } from "vitest";
import fs from "fs";
import path from "path";

// The actual DB path used by fileStore
const DB_PATH = path.join(__dirname, "../data/tasks.json");

function seedDb(tasks: object[] = []) {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(tasks, null, 2));
}

// ─── Storage layer tests ──────────────────────────────────────────────────────
import { readTasks, writeTasks } from "../src/storage/fileStore";

describe("fileStore", () => {
  it("returns an empty array when no tasks exist", () => {
    seedDb([]);
    const tasks = readTasks();
    expect(Array.isArray(tasks)).toBe(true);
    expect(tasks.length).toBe(0);
  });

  it("persists tasks correctly across write/read cycle", () => {
    seedDb([]);
    const sample = [{
      id: "abc-123", title: "Test task", description: "",
      dueDate: null, completed: false, createdAt: new Date().toISOString(),
    }];
    writeTasks(sample as any);
    const result = readTasks();
    expect(result[0].id).toBe("abc-123");
    expect(result[0].title).toBe("Test task");
  });
});

// ─── API integration tests ────────────────────────────────────────────────────
import request from "supertest";
import app from "../src/index";

describe("POST /api/tasks", () => {
  beforeEach(() => seedDb([]));

  it("creates a task with valid title", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ title: "Buy groceries", description: "Milk and eggs" });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Buy groceries");
    expect(res.body.completed).toBe(false);
    expect(res.body.id).toBeDefined();
  });

  it("returns 400 when title is missing", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ description: "No title here" });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Title is required");
  });
});

describe("GET /api/tasks", () => {
  beforeEach(() => seedDb([
    { id: "1", title: "Older task", description: "", dueDate: null, completed: false, createdAt: "2024-01-01T00:00:00.000Z" },
    { id: "2", title: "Newer task", description: "", dueDate: null, completed: false, createdAt: "2024-06-01T00:00:00.000Z" },
  ]));

  it("returns tasks sorted newest first", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(res.body[0].title).toBe("Newer task");
    expect(res.body[1].title).toBe("Older task");
  });

  it("filters tasks by search query", async () => {
    const res = await request(app).get("/api/tasks?search=newer");
    expect(res.body.length).toBe(1);
    expect(res.body[0].title).toBe("Newer task");
  });
});

describe("PATCH /api/tasks/:id/toggle", () => {
  beforeEach(() => seedDb([
    { id: "t1", title: "Toggle me", description: "", dueDate: null, completed: false, createdAt: new Date().toISOString() },
  ]));

  it("toggles completed from false to true", async () => {
    const res = await request(app).patch("/api/tasks/t1/toggle");
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
  });
});

describe("DELETE /api/tasks/:id", () => {
  beforeEach(() => seedDb([
    { id: "d1", title: "Delete me", description: "", dueDate: null, completed: false, createdAt: new Date().toISOString() },
  ]));

  it("deletes an existing task", async () => {
    const res = await request(app).delete("/api/tasks/d1");
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Task deleted");
  });

  it("returns 404 for non-existent task", async () => {
    const res = await request(app).delete("/api/tasks/ghost-id");
    expect(res.status).toBe(404);
  });
});
