import { useState } from "react";
import type { Task } from "../types/task";
import { isOverdue, formatDate } from "../utils/date";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, data: Partial<Pick<Task, "title" | "description" | "dueDate">>) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description);
  const [editDue, setEditDue] = useState(task.dueDate ?? "");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [toggling, setToggling] = useState(false);

  const overdue = isOverdue(task.dueDate, task.completed);

  const handleToggle = async () => {
    setToggling(true);
    await onToggle(task.id);
    setToggling(false);
  };

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onEdit(task.id, {
      title: editTitle.trim(),
      description: editDesc.trim(),
      dueDate: editDue || null,
    });
    setEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDesc(task.description);
    setEditDue(task.dueDate ?? "");
    setEditing(false);
  };

  // Card border + bg based on state
  const cardStyle = task.completed
    ? "bg-gray-50 border-gray-100"
    : overdue
    ? "bg-white border-l-4 border-l-red-400 border-t-red-100 border-r-red-100 border-b-red-100"
    : "bg-white border-gray-200 hover:border-indigo-200 hover:shadow-md";

  return (
    <div className={`rounded-xl border shadow-sm p-4 transition-all duration-200 ${cardStyle}`}>

      {/* ── Overdue banner ─────────────────────────────── */}
      {overdue && !editing && (
        <div className="flex items-center gap-1.5 mb-3 text-xs font-semibold text-red-500 bg-red-50 rounded-lg px-3 py-1.5">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
          </svg>
          Overdue — mark complete or update due date
        </div>
      )}

      {editing ? (
        /* ── Edit mode ──────────────────────────────────── */
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">Title *</label>
            <input
              autoFocus
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              className="w-full text-sm font-medium border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">Description</label>
            <textarea
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              rows={2}
              placeholder="Add a description..."
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 resize-none text-gray-600 placeholder-gray-400"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">Due date</label>
            <input
              type="date"
              value={editDue}
              onChange={(e) => setEditDue(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
            />
          </div>
          <div className="flex gap-2 pt-1 border-t border-gray-100">
            <button
              onClick={handleSave}
              className="bg-indigo-600 text-white text-xs font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all"
            >
              Save changes
            </button>
            <button
              onClick={handleCancel}
              className="text-gray-500 text-xs font-medium px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 active:scale-95 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        /* ── View mode ──────────────────────────────────── */
        <div className="flex items-start gap-3">

          {/* Checkbox — always visible and clickable */}
          <button
            onClick={handleToggle}
            disabled={toggling}
            title={task.completed ? "Mark as active" : "Mark as complete"}
            className={`
              mt-0.5 w-6 h-6 rounded-full border-2 flex-shrink-0
              flex items-center justify-center
              transition-all duration-200 active:scale-90
              ${toggling ? "opacity-50 cursor-wait" : "cursor-pointer"}
              ${task.completed
                ? "bg-emerald-500 border-emerald-500 shadow-sm shadow-emerald-200"
                : overdue
                ? "border-red-400 hover:border-red-500 hover:bg-red-50 bg-white"
                : "border-gray-300 hover:border-indigo-400 hover:bg-indigo-50 bg-white"
              }
            `}
          >
            {task.completed && (
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
            {!task.completed && overdue && (
              <div className="w-2 h-2 rounded-full bg-red-300" />
            )}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-semibold leading-snug ${
              task.completed ? "line-through text-gray-400" : overdue ? "text-gray-800" : "text-gray-800"
            }`}>
              {task.title}
            </p>

            {task.description && (
              <p className={`text-xs mt-1 leading-relaxed ${task.completed ? "text-gray-400" : "text-gray-500"}`}>
                {task.description}
              </p>
            )}

            {/* Tags row */}
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {task.dueDate && (
                <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                  overdue
                    ? "bg-red-100 text-red-600 border border-red-200"
                    : task.completed
                    ? "bg-gray-100 text-gray-400"
                    : "bg-blue-50 text-blue-600 border border-blue-100"
                }`}>
                  {overdue ? (
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                    </svg>
                  ) : (
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  )}
                  {overdue ? `Overdue · ${formatDate(task.dueDate)}` : formatDate(task.dueDate)}
                </span>
              )}

              {task.completed && (
                <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  Done
                </span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 flex-shrink-0 opacity-60 group-hover:opacity-100">
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
              title="Edit task"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>

            {confirmDelete ? (
              <div className="flex items-center gap-1 bg-red-50 border border-red-200 rounded-lg px-2 py-1">
                <span className="text-xs text-red-600 font-medium">Delete?</span>
                <button
                  onClick={() => onDelete(task.id)}
                  className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-md hover:bg-red-600 transition font-medium"
                >
                  Yes
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="text-xs text-gray-500 px-2 py-0.5 rounded-md hover:bg-gray-100 transition"
                >
                  No
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmDelete(true)}
                className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                title="Delete task"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
