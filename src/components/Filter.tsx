import { useTodo } from '../context/TodoContext';
import type { FilterType } from '../types/todo';

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function Filter() {
  const { state, setFilter, clearCompleted } = useTodo();
  const completedCount = state.todos.filter((t) => t.completed).length;

  return (
    <div className="flex items-center justify-between mt-4">
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              state.filter === f.value
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          onClick={clearCompleted}
          className="text-sm text-gray-500 hover:text-red-500 transition-colors"
        >
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}
