"use client";

import { useState } from "react";
import {
  IconBoard, IconCanvas, IconChart, IconCheck, IconClock,
  IconFolders, IconHome, IconPlay, IconSettings,
} from "./icons";

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 15h2m4 0h2" />
    </svg>
  );
}

type View = "Home" | "Planner" | "Calendar" | "Reports";

const views = [
  { name: "Home", Icon: IconHome },
  { name: "Planner", Icon: IconBoard },
  { name: "Calendar", Icon: CalendarIcon },
  { name: "Reports", Icon: IconChart },
] satisfies { name: View; Icon: typeof IconBoard }[];

const navigation = [
  ...views,
  { name: "Workspaces", Icon: IconFolders },
  { name: "Insights", Icon: IconClock },
  { name: "Canvas", Icon: IconCanvas },
];

const lanes = [
  { name: "Backlog", Icon: IconFolders, estimate: "1h 20m", tasks: [
    ["Outline the next newsletter", "35m"],
    ["Collect competitor examples", "45m"],
  ] },
  { name: "This Week", Icon: CalendarIcon, estimate: "1h 45m", tasks: [
    ["Edit the walkthrough", "1h"],
    ["Prepare release notes", "45m"],
  ] },
  { name: "Today", Icon: IconClock, estimate: "1h 35m", tasks: [
    ["Review launch videos", "45m"],
    ["Send final homepage copy", "30m"],
    ["Collect beta feedback", "20m"],
  ] },
  { name: "Done", Icon: IconCheck, tasks: [
    ["Approve type scale", "24m"],
    ["Check mobile layout", "31m"],
  ] },
];

function PlannerPreview() {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h2 className="grow text-xl font-semibold tracking-tight text-ink">Planner</h2>
        <span className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs text-ink-muted">All tasks</span>
        <span className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs text-ink-muted">Nov 13, 2026</span>
      </div>
      <div className="grid items-stretch gap-2.5 grid-cols-2 lg:grid-cols-4">
        {lanes.map(({ name, Icon, estimate, tasks }) => {
          const today = name === "Today";
          const done = name === "Done";
          return (
            <section key={name} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-sunken/50">
              <div className="border-b border-line px-2.5 pt-2.5">
                <div className="flex min-h-7 items-center gap-1.5">
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${today ? "bg-accent text-white" : "bg-surface text-ink-muted"}`}>
                    <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="min-w-0 grow text-xs font-semibold text-ink">{name}</h3>
                  <span className="rounded-full bg-surface px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-ink-muted">{tasks.length}</span>
                </div>
                <div className="flex min-h-7 items-center justify-between gap-1 text-[10px] tabular-nums text-ink-muted">
                  {today && <span>2/5 complete</span>}
                  {estimate && <span className="ml-auto whitespace-nowrap">{estimate}</span>}
                </div>
                {today ? (
                  <div className="mb-2 h-1 overflow-hidden rounded-full bg-surface">
                    <div className="h-full w-2/5 rounded-full bg-accent" />
                  </div>
                ) : <div className="h-3" aria-hidden="true" />}
              </div>
              <ul className="space-y-2 p-2">
                {tasks.map(([title, time]) => (
                  <li key={title} className="flex min-h-[61px] gap-2 rounded-lg border border-line bg-surface px-2 py-2 shadow-soft">
                    <span aria-hidden="true" className={`mt-0.5 grid h-3 w-3 shrink-0 place-items-center rounded-[4px] border ${done ? "border-state-success bg-state-success text-white" : "border-line-strong"}`}>
                      {done && <IconCheck className="h-2.5 w-2.5" />}
                    </span>
                    <div className="min-w-0">
                      <p className="break-words text-[11px] font-medium leading-[1.3] text-ink">{title}</p>
                      <p className="mt-1 text-[10px] tabular-nums text-ink-muted">{time}</p>
                    </div>
                  </li>
                ))}
              </ul>
              {today && (
                <div className="mt-auto px-2 pb-2">
                  <p className="flex items-center justify-center gap-1 rounded-md bg-accent px-1 py-1.5 text-center text-[10px] font-semibold text-white">
                    <IconPlay aria-hidden="true" className="h-2.5 w-2.5 shrink-0" />
                    Focus on next task
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const blocks = [
  { title: "Review launch videos", time: "9:00–9:45 AM", palette: "border-focus/30 bg-focus/10" },
  { title: "Send final homepage copy", time: "11:00–11:30 AM", palette: "border-break/35 bg-break/10" },
  { title: "Collect beta feedback", time: "2:00–2:20 PM", palette: "border-wellbeing/30 bg-wellbeing/10" },
];

function CalendarPreview() {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Calendar</h2>
          <p className="mt-0.5 text-xs text-ink-muted">Friday, November 13, 2026</p>
        </div>
        <span className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs text-ink-muted">November 2026</span>
      </div>
      <ol aria-label="November 9 to 15" className="grid grid-cols-7 gap-1 rounded-xl border border-line bg-surface p-1">
        {week.map((label, index) => (
          <li key={label} className={`grid min-w-0 place-items-center rounded-lg py-1.5 text-[10px] leading-snug ${index === 4 ? "bg-accent text-white" : "text-ink-muted"}`}>
            {label}
            <span className="mt-0.5 text-xs font-semibold tabular-nums">{index + 9}</span>
          </li>
        ))}
      </ol>
      <div className="mt-3 rounded-xl border border-line bg-surface">
        <div className="flex gap-1.5 border-b border-line px-3 py-2 text-xs">
          <span className="px-2 py-1 text-ink-muted">Timeline</span>
          <span className="rounded-md bg-sunken px-2 py-1 font-semibold text-ink">Agenda</span>
        </div>
        <ol className="space-y-2 px-2 pb-2 pt-2 sm:px-3">
          {blocks.map(block => (
            <li key={block.title} className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg border px-3 py-2.5 ${block.palette}`}>
              <span className="text-xs font-semibold text-ink">{block.title}</span>
              <span className="text-[11px] tabular-nums text-ink-muted">{block.time}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

const metrics = [
  { title: "Focus time", value: "9 hr 20 min", note: "7 of 7 days with focus", Icon: IconClock, color: "text-indigo-700" },
  { title: "Tasks completed", value: "16", note: "Latest · Check mobile layout", Icon: IconCheck, color: "text-emerald-700" },
  { title: "Active screen time", value: "21 hr 40 min", note: "Active desktop app use", Icon: IconChart, color: "text-violet-700" },
];

const focusDays = [
  ["Sat", 75], ["Sun", 105], ["Mon", 55], ["Tue", 110], ["Wed", 80], ["Thu", 35], ["Fri", 100],
] as const;

function ReportsPreview() {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink">Reports</h2>
          <p className="mt-0.5 text-xs text-ink-muted">Nov 7 – Nov 13, 2026</p>
        </div>
        <div className="flex gap-1 rounded-lg border border-line bg-surface p-1 text-[11px]">
          <span className="px-2 py-1 text-ink-muted">Day</span>
          <span className="rounded-md bg-accent px-2 py-1 font-semibold text-white">7 days</span>
          <span className="px-2 py-1 text-ink-muted">30 days</span>
        </div>
      </div>
      <dl className="grid gap-2 sm:grid-cols-3">
        {metrics.map(({ title, value, note, Icon, color }, index) => (
          <div key={title} className={`min-w-0 rounded-xl border bg-surface p-2.5 sm:p-3 ${index === 0 ? "border-accent/45" : "border-line"}`}>
            <dt className="flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
              <Icon aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 ${color}`} />
              {title}
            </dt>
            <dd className={`mt-1 text-[clamp(17px,2.2vw,23px)] font-semibold leading-tight tracking-tight tabular-nums ${color}`}>{value}</dd>
            <dd className="mt-1 text-[10px] leading-tight text-ink-muted">{note}</dd>
          </div>
        ))}
      </dl>
      <section className="mt-3 rounded-xl border border-line bg-surface p-3" aria-label="Focus trend">
        <h3 className="text-xs font-semibold text-ink">Focus trend</h3>
        <div className="mt-3 grid grid-cols-7 gap-2 text-center" aria-hidden="true">
          {focusDays.map(([day, minutes]) => (
            <div key={day}>
              <div className="flex h-20 items-end justify-center border-b border-line sm:h-24">
                <span className="w-full max-w-10 rounded-t-md bg-indigo-600" style={{ height: `${minutes / 110 * 100}%` }} />
              </div>
              <p className="mt-1.5 text-[10px] text-ink-muted">{day}</p>
            </div>
          ))}
        </div>
        <ul className="sr-only">
          {focusDays.map(([day, minutes]) => <li key={day}>{day}, {minutes} minutes</li>)}
        </ul>
      </section>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl bg-indigo-50 p-3"><h3 className="text-xs font-semibold text-indigo-900">Daily goal reached</h3><p className="mt-1 text-sm text-indigo-900">5 of 7 days</p></div>
        <div className="rounded-xl bg-sky-50 p-3"><h3 className="text-xs font-semibold text-sky-900">Day with the most focus</h3><p className="mt-1 text-sm text-sky-900">Tuesday · 1 hr 50 min</p></div>
      </div>
    </>
  );
}

function HomePreview() {
  const measures = [
    { label: "Focus today", value: "45 min", note: "90-minute daily goal", color: "bg-indigo-50 text-indigo-900" },
    { label: "Completed today", value: "3", note: "2 still on today’s plan", color: "bg-emerald-50 text-emerald-900" },
    { label: "Estimated work left", value: "1 hr 20 min", note: "1 task needs an estimate", color: "bg-sky-50 text-sky-900" },
    { label: "Overdue", value: "1", note: "Open task due before today", color: "bg-amber-50 text-amber-900" },
  ];
  return (
    <>
      <h2 className="mb-3 text-xl font-semibold tracking-tight text-ink">Today’s work</h2>
      <dl className="grid grid-cols-2 gap-2">
        {measures.map(item => (
          <div key={item.label} className={`rounded-xl p-3 ${item.color}`}>
            <dt className="text-xs font-medium">{item.label}</dt>
            <dd className="mt-1 text-lg font-semibold tracking-tight tabular-nums">{item.value}</dd>
            <dd className="mt-1 text-[11px]">{item.note}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 rounded-xl border border-line bg-surface p-3">
        <h3 className="text-xs font-semibold text-ink">Needs attention</h3>
        <p className="mt-1.5 text-sm text-ink-muted">Review yesterday’s project handoff</p>
      </div>
    </>
  );
}

export default function AppMockup() {
  const [view, setView] = useState<View>("Planner");
  return (
    <div>
      <div role="group" aria-label="Product preview" className="mx-auto mb-4 flex w-fit max-w-full flex-wrap justify-center gap-0.5 rounded-xl border border-line bg-surface p-1 shadow-soft">
        {views.map(({ name, Icon }) => (
          <button
            key={name}
            type="button"
            aria-pressed={view === name}
            aria-controls="quoril-preview"
            onClick={() => setView(name)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 ${view === name ? "bg-ink text-paper" : "text-ink-muted hover:bg-sunken hover:text-ink"}`}
          >
            <Icon aria-hidden="true" className="h-3.5 w-3.5" />
            {name}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-[20px] border border-line-strong bg-paper text-left shadow-lift">
        <div aria-hidden="true" className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2.5 sm:px-4">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-ink text-[11px] font-bold text-paper">Q</span>
          <span className="text-[11px] font-medium text-ink-muted">Quoril · {view}</span>
          <div className="ml-auto flex items-center gap-4 text-ink-muted">
            <span className="h-px w-2.5 bg-current" />
            <span className="h-2 w-2 rounded-[1px] border border-current" />
            <svg className="h-2.5 w-2.5" viewBox="0 0 12 12" stroke="currentColor" fill="none"><path d="m2 2 8 8m0-8-8 8" /></svg>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:min-h-[435px] sm:grid-cols-[142px_minmax(0,1fr)] lg:grid-cols-[174px_minmax(0,1fr)]">
          <aside aria-hidden="true" className="hidden min-w-0 flex-col border-r border-line bg-surface p-2.5 sm:flex">
            <div className="mb-3 flex items-center gap-2 rounded-md px-2 py-1.5">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-sunken text-[11px] font-semibold text-ink">S</span>
              <span className="truncate text-[11px] font-semibold text-ink">Studio workspace</span>
            </div>
            <ul className="space-y-1">
              {navigation.map(({ name, Icon }) => (
                <li key={name} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium ${view === name ? "bg-sunken font-semibold text-ink" : "text-ink-muted"}`}>
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-auto flex items-center gap-2 border-t border-line px-2 pt-2 text-[11px] font-medium text-ink-muted">
              <IconSettings className="h-3.5 w-3.5 shrink-0" />
              Settings
            </p>
          </aside>
          <section id="quoril-preview" aria-label={`${view} example`} className="min-w-0 bg-paper p-3 sm:p-4">
            {view === "Home" ? <HomePreview /> : view === "Planner" ? <PlannerPreview /> : view === "Calendar" ? <CalendarPreview /> : <ReportsPreview />}
          </section>
        </div>
      </div>
    </div>
  );
}
