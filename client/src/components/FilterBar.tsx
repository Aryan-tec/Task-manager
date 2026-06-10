import type { FilterType } from "../types/task";

interface Props {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
}

const filters: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

export default function FilterBar({ filter, onFilterChange, activeCount, completedCount }: Props) {
  return (
    <div className="flex items-center justify-between mb-4">
      {/* Filter tabs */}
      <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`text-sm px-3 py-1.5 rounded-md font-medium transition-all ${
              filter === f.value
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Count badges */}
      <div className="flex items-center gap-3 text-xs text-gray-500">
        <span>
          <span className="font-semibold text-indigo-600">{activeCount}</span> active
        </span>
        <span className="text-gray-300">|</span>
        <span>
          <span className="font-semibold text-green-600">{completedCount}</span> done
        </span>
      </div>
    </div>
  );
}
