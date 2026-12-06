"use client";

import { useEffect, useMemo, useState } from "react";
import TaskCard from "../components/TaskCard";
import {
  PRIORITY_LABELS,
  SAMPLE_TASKS,
  STATUS_LABELS,
  STATUS_ORDER,
  newId,
  type Priority,
  type Status,
  type Task,
} from "../lib/tasks";

const STORAGE_KEY = "task-board-tasks-v1";

type StatusFilter = "all" | Status;
type PriorityFilter = "all" | Priority;

function loadTasks(): Task[] {
  if (typeof window === "undefined") return SAMPLE_TASKS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SAMPLE_TASKS;
    const parsed = JSON.parse(raw) as Task[];
    return Array.isArray(parsed) ? parsed : SAMPLE_TASKS;
  } catch {
    return SAMPLE_TASKS;
  }
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(SAMPLE_TASKS);
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [dragOver, setDragOver] = useState<Status | null>(null);

  // Form state (used for both adding and editing)
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [status, setStatus] = useState<Status>("todo");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setTasks(loadTasks());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Storage full or unavailable — the board still works in memory.
    }
  }, [tasks, loaded]);

  const visibleTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((t) => {
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
      if (q && !`${t.title} ${t.notes}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const doneCount = tasks.filter((t) => t.status === "done").length;
  const progress = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  function resetForm() {
    setTitle("");
    setNotes("");
    setPriority("medium");
    setStatus("todo");
    setEditingId(null);
    setFormError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setFormError("Give the task a title first.");
      return;
    }
    if (editingId) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingId
            ? { ...t, title: cleanTitle, notes: notes.trim(), priority, status }
            : t,
        ),
      );
    } else {
      setTasks((prev) => [
        ...prev,
        {
          id: newId(),
          title: cleanTitle,
          notes: notes.trim(),
          status,
          priority,
          createdAt: Date.now(),
        },
      ]);
    }
    resetForm();
  }

  function handleEdit(task: Task) {
    setEditingId(task.id);
    setTitle(task.title);
    setNotes(task.notes);
    setPriority(task.priority);
    setStatus(task.status);
    setFormError("");
    document
      .getElementById("task-form")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function handleDelete(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingId === id) resetForm();
  }

  function moveTask(id: string, next: Status) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: next } : t)),
    );
  }

  function clearDone() {
    setTasks((prev) => prev.filter((t) => t.status !== "done"));
  }

  function resetBoard() {
    setTasks(SAMPLE_TASKS);
    resetForm();
  }

  const columns: Status[] =
    statusFilter === "all" ? STATUS_ORDER : [statusFilter];

  return (
    <main className="min-h-screen bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-volt">
              Shifat Hossain — Frontend Developer
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Task Board
            </h1>
            <p className="mt-2 max-w-xl text-muted">
              A fast, clean board for the day. Add a task, drag it across the
              columns, and it is saved in your browser — no account, no server.
            </p>
          </div>
          <div className="w-full max-w-xs rounded-xl border border-line bg-coal p-4">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-muted">Progress</span>
              <span className="font-semibold">
                {doneCount} of {tasks.length} done · {progress}%
              </span>
            </div>
            <div
              className="mt-2 h-2 overflow-hidden rounded-full bg-line"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tasks completed"
            >
              <div
                className="h-full rounded-full bg-volt transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={clearDone}
                disabled={doneCount === 0}
                className="flex-1 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-muted transition hover:border-volt hover:text-volt disabled:opacity-40"
              >
                Clear done
              </button>
              <button
                type="button"
                onClick={resetBoard}
                className="flex-1 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-muted transition hover:border-volt hover:text-volt"
              >
                Reset samples
              </button>
            </div>
          </div>
        </header>

        {/* Add / edit form */}
        <section
          id="task-form"
          aria-label="Add or edit a task"
          className="mt-8 rounded-2xl border border-line bg-coal p-4 sm:p-5"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
            {editingId ? "Edit task" : "Add a task"}
          </h2>
          <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs doing? e.g. Finish the portfolio hero"
                aria-label="Task title"
                maxLength={120}
                className="min-w-0 flex-1 rounded-lg border border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-volt focus:outline-none"
              />
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                aria-label="Priority"
                className="rounded-lg border border-line bg-ink px-3 py-2.5 text-sm text-paper focus:border-volt focus:outline-none"
              >
                {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
                  <option key={p} value={p}>
                    {PRIORITY_LABELS[p]} priority
                  </option>
                ))}
              </select>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Status)}
                aria-label="Column"
                className="rounded-lg border border-line bg-ink px-3 py-2.5 text-sm text-paper focus:border-volt focus:outline-none"
              >
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notes (optional)"
                aria-label="Task notes"
                maxLength={240}
                className="min-w-0 flex-1 rounded-lg border border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-volt focus:outline-none"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-lg bg-volt px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-lime-300"
                >
                  {editingId ? "Save changes" : "Add task"}
                </button>
                {editingId ? (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-muted transition hover:border-volt hover:text-volt"
                  >
                    Cancel
                  </button>
                ) : null}
              </div>
            </div>
            {formError ? (
              <p role="alert" className="text-sm text-red-300">
                {formError}
              </p>
            ) : null}
          </form>
        </section>

        {/* Search + filters */}
        <section
          aria-label="Search and filter tasks"
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks…"
            aria-label="Search tasks"
            className="w-full max-w-sm rounded-lg border border-line bg-coal px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-volt focus:outline-none"
          />
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex rounded-lg border border-line bg-coal p-1"
              role="group"
              aria-label="Filter by status"
            >
              {(["all", ...STATUS_ORDER] as StatusFilter[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  aria-pressed={statusFilter === s}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    statusFilter === s
                      ? "bg-volt text-ink"
                      : "text-muted hover:text-paper"
                  }`}
                >
                  {s === "all" ? "All" : STATUS_LABELS[s]}
                </button>
              ))}
            </div>
            <select
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value as PriorityFilter)
              }
              aria-label="Filter by priority"
              className="rounded-lg border border-line bg-coal px-3 py-2 text-sm text-paper focus:border-volt focus:outline-none"
            >
              <option value="all">All priorities</option>
              {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
                <option key={p} value={p}>
                  {PRIORITY_LABELS[p]} priority
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Columns */}
        {visibleTasks.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-coal/50 p-10 text-center">
            <p className="text-lg font-semibold">No tasks match.</p>
            <p className="mt-1 text-sm text-muted">
              Try a different search or filter — or add a task above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
                setPriorityFilter("all");
              }}
              className="mt-4 rounded-lg bg-volt px-4 py-2 text-sm font-semibold text-ink transition hover:bg-lime-300"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div
            className={`mt-6 grid gap-4 ${
              columns.length === 1
                ? "grid-cols-1"
                : "grid-cols-1 md:grid-cols-3"
            }`}
          >
            {columns.map((column) => {
              const columnTasks = visibleTasks.filter(
                (t) => t.status === column,
              );
              return (
                <section
                  key={column}
                  aria-label={`${STATUS_LABELS[column]} column`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(column);
                  }}
                  onDragLeave={() => setDragOver(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(null);
                    const id = e.dataTransfer.getData("text/plain");
                    if (id) moveTask(id, column);
                  }}
                  className={`rounded-2xl border p-3 transition sm:p-4 ${
                    dragOver === column
                      ? "border-volt bg-volt/5"
                      : "border-line bg-coal/60"
                  }`}
                >
                  <div className="flex items-center justify-between px-1 pb-3">
                    <h2 className="text-sm font-semibold uppercase tracking-wider">
                      {STATUS_LABELS[column]}
                    </h2>
                    <span className="rounded-full bg-line px-2 py-0.5 text-xs font-semibold text-paper">
                      {columnTasks.length}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    {columnTasks.length === 0 ? (
                      <p className="rounded-xl border border-dashed border-line p-4 text-center text-sm text-muted">
                        {dragOver === column
                          ? "Drop the task here"
                          : "No tasks here yet — drag one in, or add it above."}
                      </p>
                    ) : (
                      columnTasks.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                          onMove={moveTask}
                        />
                      ))
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        <footer className="mt-10 border-t border-line pt-6 text-center text-sm text-muted">
          Built by{" "}
          <a
            className="font-medium text-paper underline decoration-volt underline-offset-4 hover:text-volt"
            href="https://shifathossain.vercel.app"
          >
            Shifat Hossain
          </a>{" "}
          · React, TypeScript &amp; Tailwind CSS · Tasks are saved in your
          browser (localStorage) — nothing leaves your device.
        </footer>
      </div>
    </main>
  );
}
