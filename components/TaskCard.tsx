"use client";

import { PRIORITY_LABELS, STATUS_ORDER, type Status, type Task } from "../lib/tasks";

const PRIORITY_STYLE: Record<Task["priority"], string> = {
  high: "bg-red-500/15 text-red-300 border-red-500/30",
  medium: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  low: "bg-sky-500/15 text-sky-300 border-sky-500/30",
};

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onMove,
}: {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, status: Status) => void;
}) {
  const index = STATUS_ORDER.indexOf(task.status);
  const prev = STATUS_ORDER[index - 1];
  const next = STATUS_ORDER[index + 1];

  return (
    <article
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", task.id);
        e.dataTransfer.effectAllowed = "move";
      }}
      className="group rounded-xl border border-line bg-card p-4 shadow-sm transition hover:border-volt/50 cursor-grab active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[15px] font-semibold leading-snug text-paper">
          {task.title}
        </h3>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${PRIORITY_STYLE[task.priority]}`}
        >
          {PRIORITY_LABELS[task.priority]}
        </span>
      </div>

      {task.notes ? (
        <p className="mt-2 text-sm leading-relaxed text-muted">{task.notes}</p>
      ) : null}

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`Move "${task.title}" to previous column`}
            disabled={!prev}
            onClick={() => prev && onMove(task.id, prev)}
            className="rounded-md border border-line px-2 py-1 text-xs text-muted transition hover:border-volt hover:text-volt disabled:opacity-30 disabled:hover:border-line disabled:hover:text-muted"
          >
            ← Move
          </button>
          <button
            type="button"
            aria-label={`Move "${task.title}" to next column`}
            disabled={!next}
            onClick={() => next && onMove(task.id, next)}
            className="rounded-md border border-line px-2 py-1 text-xs text-muted transition hover:border-volt hover:text-volt disabled:opacity-30 disabled:hover:border-line disabled:hover:text-muted"
          >
            Move →
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="rounded-md px-2 py-1 text-xs font-medium text-paper/80 transition hover:bg-white/5 hover:text-volt"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="rounded-md px-2 py-1 text-xs font-medium text-red-300/80 transition hover:bg-red-500/10 hover:text-red-300"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
