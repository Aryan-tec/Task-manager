import type { FilterType } from "../types/task";

interface Props {
  filter: FilterType;
  search: string;
}

export default function EmptyState({ filter, search }: Props) {
  const getContent = () => {
    if (search) return {
      emoji: "🔍",
      title: `No results for "${search}"`,
      sub: "Try a different keyword or clear the search.",
      action: null,
    };
    if (filter === "active") return {
      emoji: "🎉",
      title: "All caught up!",
      sub: "No active tasks. Time to relax or add something new.",
      action: null,
    };
    if (filter === "completed") return {
      emoji: "📋",
      title: "Nothing completed yet",
      sub: "Complete a task and it'll show up here.",
      action: null,
    };
    return {
      emoji: "✨",
      title: "No tasks yet",
      sub: "Add your first task above to get started.",
      action: "Add a task ↑",
    };
  };

  const { emoji, title, sub } = getContent();

  return (
    <div className="text-center py-16 px-4">
      <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
        {emoji}
      </div>
      <p className="font-semibold text-gray-700 text-base">{title}</p>
      <p className="text-sm text-gray-400 mt-1.5 max-w-xs mx-auto">{sub}</p>
    </div>
  );
}
