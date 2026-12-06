import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Task Board — Shifat Hossain",
  description:
    "A fast, clean task board by Shifat Hossain. Add, edit, delete and drag tasks between To Do, Doing and Done. Saved in your browser.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
