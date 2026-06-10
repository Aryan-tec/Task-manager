import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { readTasks, writeTasks } from "../storage/fileStore";
import { CreateTaskInput, UpdateTaskInput } from "../types/task";

// GET /api/tasks — returns all tasks sorted newest first
// Optional query param: ?search=keyword
export function getAllTasks(req: Request, res: Response): void {
  const tasks = readTasks();
  const search = req.query.search as string | undefined;

  const result = tasks
    .filter((t) =>
      search ? t.title.toLowerCase().includes(search.toLowerCase()) : true
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

  res.json(result);
}

// POST /api/tasks — create a new task
export function createTask(req: Request, res: Response): void {
  const { title, description, dueDate }: CreateTaskInput = req.body;

  if (!title || title.trim() === "") {
    res.status(400).json({ error: "Title is required" });
    return;
  }

  const tasks = readTasks();

  const newTask = {
    id: uuidv4(),
    title: title.trim(),
    description: description?.trim() ?? "",
    dueDate: dueDate ?? null,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
}

// PUT /api/tasks/:id — edit title, description, dueDate, or completed
export function updateTask(req: Request, res: Response): void {
  const { id } = req.params;
  const updates: UpdateTaskInput = req.body;

  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  tasks[index] = { ...tasks[index], ...updates };
  writeTasks(tasks);

  res.json(tasks[index]);
}

// PATCH /api/tasks/:id/toggle — flip completed status
export function toggleTask(req: Request, res: Response): void {
  const { id } = req.params;
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  tasks[index].completed = !tasks[index].completed;
  writeTasks(tasks);

  res.json(tasks[index]);
}

// DELETE /api/tasks/:id — remove a task
export function deleteTask(req: Request, res: Response): void {
  const { id } = req.params;
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  const deleted = tasks.splice(index, 1)[0];
  writeTasks(tasks);

  res.json({ message: "Task deleted", task: deleted });
}
