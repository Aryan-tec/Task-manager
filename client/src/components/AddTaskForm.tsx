import { useState } from "react";

interface Props {
  onAdd: (title: string, description: string, dueDate: string | null) => Promise<void>;
}

export default function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!title.trim()) { setError("Title is required"); return; }
    setLoading(true);
    setError("");
    try {
      await onAdd(title.trim(), description.trim(), dueDate || null);
      setTitle(""); setDescription(""); setDueDate(""); setExpanded(false);
    } catch {
      setError("Failed to add task. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`bg-white rounded-xl border shadow-sm transition-all duration-200 ${expanded ? "border-indigo-200 shadow-indigo-50 shadow-md" : "border-gray-200"}`}>
      {/* Main input row */}
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="w-6 h-6 rounded-full border-2 border-dashed border-gray-300 flex-shrink-0 flex items-center justify-center">
          <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError(""); }}
          onFocus={() => setExpanded(true)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="flex-1 outline-none text-sm text-gray-800 placeholder-gray-400 bg-transparent"
        />
        {(title || expanded) && (
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-all active:scale-95 disabled:opacity-50 flex-shrink-0"
          >
            {loading ? "Adding..." : "Add task"}
          </button>
        )}
      </div>

      {error && <p className="text-red-500 text-xs px-4 pb-2 -mt-1">{error}</p>}

      {/* Expanded details */}
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-gray-100 pt-3">
          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="w-full text-sm border border-gray-200 rounded-lg p-2.5 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-50 resize-none text-gray-700 placeholder-gray-400 transition"
          />
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-50 text-gray-700 transition"
              />
            </div>
            <button
              onClick={() => { setExpanded(false); setTitle(""); setDescription(""); setDueDate(""); setError(""); }}
              className="text-xs text-gray-400 hover:text-gray-600 ml-auto transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
