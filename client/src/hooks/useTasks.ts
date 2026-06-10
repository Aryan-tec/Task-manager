import { useState, useEffect, useCallback } from "react";
import type { Task, FilterType } from "../types/task";
import { api } from "../utils/api";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setError(null);
      const data = await api.getTasks(search || undefined);
      setTasks(data);
    } catch {
      setError("Could not load tasks. Is the server running?");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    setLoading(true);
    const debounce = setTimeout(fetchTasks, 300);
    return () => clearTimeout(debounce);
  }, [fetchTasks]);

  const addTask = async (title: string, description: string, dueDate: string | null) => {
    const created = await api.createTask({ title, description, dueDate });
    setTasks((prev) => [created, ...prev]);
  };

  const editTask = async (
    id: string,
    data: Partial<Pick<Task, "title" | "description" | "dueDate">>
  ) => {
    const updated = await api.updateTask(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const toggleTask = async (id: string) => {
    const updated = await api.toggleTask(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const deleteTask = async (id: string) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    search,
    setSearch,
    loading,
    error,
    activeCount,
    completedCount,
    addTask,
    editTask,
    toggleTask,
    deleteTask,
  };
}
