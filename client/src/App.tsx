import { useTasks } from "./hooks/useTasks";
import AddTaskForm from "./components/AddTaskForm";
import TaskCard from "./components/TaskCard";
import FilterBar from "./components/FilterBar";
import SearchBar from "./components/SearchBar";
import EmptyState from "./components/EmptyState";

export default function App() {
  const {
    tasks,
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
  } = useTasks();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">

      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-indigo-200">
              <svg className="w-4.5 h-4.5 text-white w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-none">TaskFlow</h1>
              <p className="text-xs text-gray-400 leading-none mt-0.5">Personal task manager</p>
            </div>
          </div>

          {/* Stats pill */}
          <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 text-xs">
            <span className="font-semibold text-indigo-600">{activeCount}</span>
            <span className="text-gray-400">active</span>
            <span className="text-gray-300 mx-0.5">·</span>
            <span className="font-semibold text-emerald-600">{completedCount}</span>
            <span className="text-gray-400">done</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-4">

        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
            </svg>
            {error}
          </div>
        )}

        <AddTaskForm onAdd={addTask} />
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
        />

        {/* Task list */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-4 animate-pulse">
                <div className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-gray-200 flex-shrink-0" />
                  <div className="flex-1 space-y-2 pt-0.5">
                    <div className="h-3.5 bg-gray-200 rounded-full w-2/3" />
                    <div className="h-3 bg-gray-100 rounded-full w-1/2" />
                    <div className="h-5 bg-gray-100 rounded-full w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState filter={filter} search={search} />
        ) : (
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onEdit={editTask}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}

        {/* Footer count */}
        {tasks.length > 0 && (
          <p className="text-center text-xs text-gray-400 pt-2">
            {tasks.length} task{tasks.length !== 1 ? "s" : ""} shown
          </p>
        )}
      </main>
    </div>
  );
}
