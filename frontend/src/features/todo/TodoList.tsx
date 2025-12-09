import { useEffect, useMemo, useState } from "react";

import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import apiClient from "../../lib/api-client";
import { cn } from "../../lib/utils";
import type { Todo } from "./types";

type FetchState = "idle" | "loading" | "error";

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<FetchState>("idle");
  const [error, setError] = useState<string | null>(null);

  const completedCount = useMemo(() => todos.filter((t) => t.completed).length, [todos]);

  useEffect(() => {
    setStatus("loading");
    apiClient
      .get<Todo[]>("/v1/todos")
      .then((res) => {
        setTodos(res.data);
        setStatus("idle");
      })
      .catch(() => {
        setStatus("error");
        setError("Could not reach API");
      });
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;
    const optimistic: Todo = {
      id: Math.max(0, ...todos.map((t) => t.id)) + 1_000_000, // temp id
      title: title.trim(),
      completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setTodos((prev) => [optimistic, ...prev]);
    setTitle("");
    try {
      const res = await apiClient.post<Todo>("/v1/todos", { title: optimistic.title });
      setTodos((prev) => [res.data, ...prev.filter((t) => t.id !== optimistic.id)]);
    } catch (e) {
      setError("Failed to add todo");
      setTodos((prev) => prev.filter((t) => t.id !== optimistic.id));
    }
  };

  const handleToggle = async (todo: Todo) => {
    const nextCompleted = !todo.completed;
    setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, completed: nextCompleted } : t)));
    try {
      const res = await apiClient.patch<Todo>(`/v1/todos/${todo.id}`, { completed: nextCompleted });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? res.data : t)));
    } catch (e) {
      setError("Failed to update todo");
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, completed: todo.completed } : t)));
    }
  };

  const handleDelete = async (todo: Todo) => {
    const prev = todos;
    setTodos((p) => p.filter((t) => t.id !== todo.id));
    try {
      await apiClient.delete(`/v1/todos/${todo.id}`);
    } catch (e) {
      setError("Failed to delete todo");
      setTodos(prev);
    }
  };

  return (
    <div className="grid gap-6 rounded-xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">Todo demo</p>
          <p className="text-lg font-semibold text-slate-100">Full-stack round-trip</p>
        </div>
        <p className="text-sm text-slate-400">
          {completedCount}/{todos.length} done
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Add a task (hit Enter)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <Button className="sm:w-32" onClick={handleAdd}>
          Add
        </Button>
      </div>

      {status === "loading" && <p className="text-sm text-slate-400">Loading todos…</p>}
      {status === "error" && (
        <p className="text-sm text-rose-300">API unreachable. Start backend then refresh.</p>
      )}
      {error && <p className="text-xs text-amber-300">{error}</p>}

      <ul className="grid gap-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={cn(
              "flex items-center gap-3 rounded-lg border border-white/5 bg-black/30 px-4 py-3",
              todo.completed && "opacity-80"
            )}
          >
            <Checkbox
              checked={todo.completed}
              onCheckedChange={() => handleToggle(todo)}
              aria-label={`Toggle ${todo.title}`}
            />
            <div className="flex-1">
              <p className={cn("text-sm text-slate-100", todo.completed && "line-through text-slate-400")}>
                {todo.title}
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => handleDelete(todo)}>
              Delete
            </Button>
          </li>
        ))}
        {todos.length === 0 && status === "idle" && (
          <li className="rounded-lg border border-dashed border-white/10 px-4 py-6 text-center text-sm text-slate-400">
            No todos yet. Add one above to see full-stack round trip.
          </li>
        )}
      </ul>
    </div>
  );
}
