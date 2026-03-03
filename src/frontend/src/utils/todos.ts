/**
 * Todo localStorage utilities
 */

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

function getTodosKey(dateKey: string): string {
  return `todos_${dateKey}`;
}

export function loadTodos(dateKey: string): Todo[] {
  try {
    const raw = localStorage.getItem(getTodosKey(dateKey));
    if (!raw) return [];
    return JSON.parse(raw) as Todo[];
  } catch {
    return [];
  }
}

export function saveTodos(dateKey: string, todos: Todo[]): void {
  localStorage.setItem(getTodosKey(dateKey), JSON.stringify(todos));
}

export function addTodo(dateKey: string, text: string): Todo[] {
  const todos = loadTodos(dateKey);
  const newTodo: Todo = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    text: text.trim(),
    completed: false,
    createdAt: Date.now(),
  };
  const updated = [...todos, newTodo];
  saveTodos(dateKey, updated);
  return updated;
}

export function toggleTodo(dateKey: string, id: string): Todo[] {
  const todos = loadTodos(dateKey);
  const updated = todos.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t,
  );
  saveTodos(dateKey, updated);
  return updated;
}

export function editTodo(dateKey: string, id: string, text: string): Todo[] {
  const todos = loadTodos(dateKey);
  const updated = todos.map((t) =>
    t.id === id ? { ...t, text: text.trim() } : t,
  );
  saveTodos(dateKey, updated);
  return updated;
}

export function deleteTodo(dateKey: string, id: string): Todo[] {
  const todos = loadTodos(dateKey);
  const updated = todos.filter((t) => t.id !== id);
  saveTodos(dateKey, updated);
  return updated;
}
