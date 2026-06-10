import fs from "fs";
import path from "path";
import { Task } from "../types/task";

const DB_PATH = path.join(__dirname, "../../data/tasks.json");

// Ensure the data directory and file exist on startup
function ensureDbExists(): void {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2));
  }
}

export function readTasks(): Task[] {
  ensureDbExists();
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as Task[];
}

export function writeTasks(tasks: Task[]): void {
  ensureDbExists();
  fs.writeFileSync(DB_PATH, JSON.stringify(tasks, null, 2));
}
