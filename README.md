# Task Board — by Shifat Hossain

A fast, clean task board. Add a task, drag it between **To Do**, **Doing** and **Done**, and it is saved in your browser — no account, no server.

Built with **Next.js 14 (App Router), React, TypeScript and Tailwind CSS**.

🔗 **Live demo:** https://task-board-one-mauve.vercel.app/

## Features

- Add, edit and delete tasks (title, notes, priority, column)
- Drag and drop tasks between columns (HTML5 drag & drop), plus Move ← / → buttons on every card — works on touch and keyboard too
- Filter by status (All / To Do / Doing / Done) and by priority (Low / Medium / High)
- Search tasks by title or notes
- Progress bar with done count, "Clear done" and "Reset samples" actions
- Saved in `localStorage` — tasks survive a reload. First visit loads 5 sample tasks
- Dark theme matching the portfolio: near-black `#0a0a0b` with lime accent `#a3e635`
- Responsive: columns stack on mobile, 3 columns on desktop

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build it

```bash
npm run build
npm run start
```

## How it works

- `app/page.tsx` — the whole board: state, form, filters, columns, drag & drop
- `components/TaskCard.tsx` — one task card (priority badge, move buttons, edit/delete)
- `lib/tasks.ts` — task type, sample tasks, status/priority labels
- Storage key: `task-board-tasks-v1` in `localStorage`

## Deploy

Static only — no backend, no API routes, no database, no env vars. Deploy by importing the repo in Vercel with the defaults (`next build`).

---

Built by [Shifat Hossain](https://github.com/Shifourt) ·
[Portfolio](https://shifathossain.vercel.app) ·
[LinkedIn](https://www.linkedin.com/in/shifathere/)
