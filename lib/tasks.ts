export type Status = "todo" | "doing" | "done";
export type Priority = "low" | "medium" | "high";

export type Task = {
  id: string;
  title: string;
  notes: string;
  status: Status;
  priority: Priority;
  createdAt: number;
};

export const STATUS_LABELS: Record<Status, string> = {
  todo: "To Do",
  doing: "Doing",
  done: "Done",
};

export const STATUS_ORDER: Status[] = ["todo", "doing", "done"];

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const SAMPLE_TASKS: Task[] = [
  {
    id: "sample-1",
    title: "Finish the portfolio hero section",
    notes: "Cube animation, headline and contact links. Check it on mobile too.",
    status: "doing",
    priority: "high",
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
  },
  {
    id: "sample-2",
    title: "Review Yellow.ai application",
    notes: "Check inbox for a reply. Prepare answers about the GradLeap LMS.",
    status: "todo",
    priority: "high",
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
  },
  {
    id: "sample-3",
    title: "Learn TanStack Query caching",
    notes: "Stale time, invalidation, optimistic updates.",
    status: "todo",
    priority: "medium",
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    id: "sample-4",
    title: "Set up the Task Board repo",
    notes: "Public repo, README, Vercel deploy.",
    status: "done",
    priority: "medium",
    createdAt: Date.now() - 1000 * 60 * 60 * 50,
  },
  {
    id: "sample-5",
    title: "Morning walk",
    notes: "30 minutes, before work.",
    status: "done",
    priority: "low",
    createdAt: Date.now() - 1000 * 60 * 60 * 72,
  },
];

export function newId(): string {
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
