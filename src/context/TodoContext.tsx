import { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Todo, FilterType } from '../types/todo';

interface State {
  todos: Todo[];
  filter: FilterType;
}

type Action =
  | { type: 'ADD'; payload: string }
  | { type: 'TOGGLE'; payload: string }
  | { type: 'DELETE'; payload: string }
  | { type: 'EDIT'; payload: { id: string; text: string } }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'SET_FILTER'; payload: FilterType }
  | { type: 'LOAD'; payload: Todo[] };

const STORAGE_KEY = 'todos';

function todoReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: crypto.randomUUID(),
            text: action.payload,
            completed: false,
            createdAt: Date.now(),
          },
        ],
      };
    case 'TOGGLE':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
        ),
      };
    case 'DELETE':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    case 'EDIT':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id ? { ...todo, text: action.payload.text } : todo
        ),
      };
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter((todo) => !todo.completed),
      };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'LOAD':
      return { ...state, todos: action.payload };
    default:
      return state;
  }
}

interface TodoContextType {
  state: State;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
  clearCompleted: () => void;
  setFilter: (filter: FilterType) => void;
  filteredTodos: Todo[];
}

const TodoContext = createContext<TodoContextType | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, { todos: [], filter: 'all' });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        dispatch({ type: 'LOAD', payload: JSON.parse(stored) });
      } catch {
        // ignore parse errors
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
  }, [state.todos]);

  const addTodo = (text: string) => dispatch({ type: 'ADD', payload: text });
  const toggleTodo = (id: string) => dispatch({ type: 'TOGGLE', payload: id });
  const deleteTodo = (id: string) => dispatch({ type: 'DELETE', payload: id });
  const editTodo = (id: string, text: string) => dispatch({ type: 'EDIT', payload: { id, text } });
  const clearCompleted = () => dispatch({ type: 'CLEAR_COMPLETED' });
  const setFilter = (filter: FilterType) => dispatch({ type: 'SET_FILTER', payload: filter });

  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <TodoContext.Provider
      value={{ state, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, setFilter, filteredTodos }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  const context = useContext(TodoContext);
  if (!context) throw new Error('useTodo must be used within TodoProvider');
  return context;
}
