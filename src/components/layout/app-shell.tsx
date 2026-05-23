"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

const navigation = [
  { href: "/", label: "Dashboard" },
  { href: "/lessons", label: "Lessons" },
  { href: "/atlas", label: "Atlas" },
  { href: "/mind-map", label: "Mind Map" },
  { href: "/flashcards", label: "Flashcards" },
  { href: "/quiz", label: "Quiz" },
  { href: "/diagnosis", label: "Diagnosis" },
  { href: "/notes", label: "Notes" }
];

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="border-b border-slate-200/80 bg-white/85 px-5 py-5 backdrop-blur lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:px-6 lg:py-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 via-blue-700 to-emerald-500 text-lg font-bold text-white shadow-soft">
            VA
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
              Vet Review
            </p>
            <h1 className="text-lg font-bold text-ink">獸醫脈管學複習</h1>
          </div>
        </div>

        <div className="mb-6 rounded-3xl border border-slate-200 bg-slate-50/90 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Scope
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Heart, Artery, Venous System, Lymphatic System, Nervous System
          </p>
        </div>

        <nav className="grid gap-2">
          {navigation.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" || pathname === "/dashboard" : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm font-medium transition",
                  active
                    ? "bg-ink text-white shadow-soft"
                    : "text-slate-600 hover:bg-slate-100 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/75 px-4 py-4 backdrop-blur lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                Study Workspace
              </p>
              <h2 className="text-xl font-bold text-ink">
                Veterinary Anatomy Vascular & Peripheral Nerve Review
              </h2>
            </div>
            <form action="/lessons" className="w-full max-w-xl">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20L17 17" />
                </svg>
                <input
                  name="q"
                  placeholder="搜尋章節、關鍵字、考點..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </form>
          </div>
        </header>

        <main className="px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
