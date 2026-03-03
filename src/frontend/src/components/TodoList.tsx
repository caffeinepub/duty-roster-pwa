import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  type Todo,
  addTodo,
  deleteTodo,
  editTodo,
  loadTodos,
  toggleTodo,
} from "@/utils/todos";
import { Check, ClipboardList, Pencil, Plus, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface TodoListProps {
  dateKey: string;
}

export function TodoList({ dateKey }: TodoListProps) {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos(dateKey));
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const editRef = useRef<HTMLInputElement>(null);

  // Reload todos when dateKey changes
  useEffect(() => {
    setTodos(loadTodos(dateKey));
    setInputValue("");
    setEditingId(null);
    setEditValue("");
  }, [dateKey]);

  // Focus edit input when editing starts
  useEffect(() => {
    if (editingId && editRef.current) {
      editRef.current.focus();
      editRef.current.select();
    }
  }, [editingId]);

  function handleAdd() {
    if (!inputValue.trim()) return;
    const updated = addTodo(dateKey, inputValue);
    setTodos(updated);
    setInputValue("");
    inputRef.current?.focus();
  }

  function handleToggle(id: string) {
    setTodos(toggleTodo(dateKey, id));
  }

  function handleStartEdit(todo: Todo) {
    setEditingId(todo.id);
    setEditValue(todo.text);
  }

  function handleSaveEdit(id: string) {
    if (!editValue.trim()) return;
    setTodos(editTodo(dateKey, id, editValue));
    setEditingId(null);
    setEditValue("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setEditValue("");
  }

  function handleDelete(id: string) {
    setTodos(deleteTodo(dateKey, id));
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleAdd();
  }

  function handleEditKeyDown(e: React.KeyboardEvent, id: string) {
    if (e.key === "Enter") handleSaveEdit(id);
    if (e.key === "Escape") handleCancelEdit();
  }

  return (
    <div className="space-y-3">
      {/* Add task input */}
      <div className="flex gap-2">
        <Input
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a task for this day..."
          className="flex-1 h-10 text-sm border-border focus-visible:ring-ring bg-card"
          data-ocid="todo.input"
        />
        <Button
          onClick={handleAdd}
          disabled={!inputValue.trim()}
          size="sm"
          className="h-10 px-3 bg-primary hover:bg-primary/90 text-primary-foreground shrink-0"
          data-ocid="todo.add_button"
        >
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>

      {/* Empty state */}
      {todos.length === 0 && (
        <div
          className="flex flex-col items-center justify-center py-8 text-muted-foreground gap-2"
          data-ocid="todo.empty_state"
        >
          <ClipboardList className="h-8 w-8 opacity-30" />
          <p className="text-sm font-medium opacity-60">
            No tasks for this day
          </p>
          <p className="text-xs opacity-40">Add your first task above</p>
        </div>
      )}

      {/* Todo list */}
      {todos.length > 0 && (
        <ul className="space-y-2">
          {todos.map((todo, index) => (
            <li
              key={todo.id}
              className="group flex items-start gap-3 p-3 rounded-xl bg-card border border-border hover:border-ring/40 transition-all duration-200 animate-fade-up"
              style={{
                animationDelay: `${index * 40}ms`,
                animationFillMode: "backwards",
              }}
              data-ocid={`todo.item.${index + 1}`}
            >
              {/* Checkbox */}
              <Checkbox
                checked={todo.completed}
                onCheckedChange={() => handleToggle(todo.id)}
                className="mt-0.5 shrink-0 border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                data-ocid={`todo.checkbox.${index + 1}`}
              />

              {/* Task text or edit input */}
              <div className="flex-1 min-w-0">
                {editingId === todo.id ? (
                  <div className="flex gap-2">
                    <Input
                      ref={editRef}
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => handleEditKeyDown(e, todo.id)}
                      className="h-7 text-sm py-0 px-2 flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveEdit(todo.id)}
                      className="text-primary hover:text-primary/80 p-1 rounded-md transition-colors"
                      aria-label="Save edit"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="text-muted-foreground hover:text-foreground p-1 rounded-md transition-colors"
                      aria-label="Cancel edit"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <span
                    className={`text-sm leading-relaxed ${
                      todo.completed
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {todo.text}
                  </span>
                )}
              </div>

              {/* Actions */}
              {editingId !== todo.id && (
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0">
                  <button
                    type="button"
                    onClick={() => handleStartEdit(todo)}
                    className="p-1.5 text-muted-foreground hover:text-primary rounded-lg hover:bg-primary/10 transition-all"
                    aria-label="Edit task"
                    data-ocid={`todo.edit_button.${index + 1}`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(todo.id)}
                    className="p-1.5 text-muted-foreground hover:text-destructive rounded-lg hover:bg-destructive/10 transition-all"
                    aria-label="Delete task"
                    data-ocid={`todo.delete_button.${index + 1}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Task count summary */}
      {todos.length > 0 && (
        <p className="text-xs text-muted-foreground text-right">
          {todos.filter((t) => t.completed).length}/{todos.length} completed
        </p>
      )}
    </div>
  );
}
