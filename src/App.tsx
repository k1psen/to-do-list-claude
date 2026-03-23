import { TodoProvider } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filter from './components/Filter';

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-8 px-4">
        <div className="max-w-xl mx-auto">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Todo App
          </h1>
          <div className="space-y-4">
            <TodoForm />
            <TodoList />
            <Filter />
          </div>
          <p className="text-center text-gray-400 text-sm mt-8">
            Double-click to edit. Data saved to localStorage.
          </p>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
