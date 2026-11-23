import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownWideNarrow,
  CalendarClock,
  Check,
  ChevronRight,
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  Sparkles,
  User,
} from "lucide-react";
import { priorityScore } from "../data";
import { scoreTone } from "./AppMock";
import { Avatar, CourseChip, ease, type CourseCode } from "./ui";

function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl bg-white font-inter text-u-ink shadow-[0_24px_50px_-28px_rgb(20_21_25/0.35),0_0_0_1px_rgb(0_0_0/0.06)] ${className}`}
    >
      {children}
    </div>
  );
}

function Crumbs({ items }: { items: string[] }) {
  return (
    <div className="flex h-10 items-center gap-1 border-b border-u-rule px-4 text-[12px] text-u-mute">
      {items.map((c, i) => (
        <span key={c} className="flex items-center gap-1">
          {i > 0 && <ChevronRight size={12} />}
          <span className={i === items.length - 1 ? "font-medium text-u-ink" : ""}>{c}</span>
        </span>
      ))}
    </div>
  );
}

/* 1. Course hub ---------------------------------------------------------- */
export function CoursePanel() {
  const [open, setOpen] = useState(true);
  return (
    <Frame>
      <Crumbs items={["Courses", "CS 220"]} />
      <div className="h-16 bg-u-brand-soft bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(74_92_246/0.08)_14px_15px)]" />
      <div className="px-5 pb-6 sm:px-7">
        <div className="-mt-6 flex size-12 items-center justify-center rounded-xl bg-white font-manrope text-[15px] font-extrabold text-u-brand shadow-sm ring-1 ring-u-rule">
          {"{ }"}
        </div>
        <h4 className="mt-3 font-manrope text-[24px] font-extrabold tracking-[-0.02em]">Data Structures</h4>
        <dl className="mt-4 grid gap-x-6 gap-y-2 text-[13px] sm:grid-cols-2">
          {[
            [User, "Instructor", "Dr. A. Okafor"],
            [CalendarClock, "Lectures", "Mon & Wed, 10:00"],
            [MapPin, "Room", "Hall B 204"],
            [Clock, "Office hours", "Thu, 2–4 pm"],
          ].map(([Icon, k, v]) => {
            const I = Icon as typeof User;
            return (
              <div key={k as string} className="flex items-center gap-2">
                <dt className="flex w-28 items-center gap-1.5 text-u-mute">
                  <I size={13} /> {k as string}
                </dt>
                <dd>{v as string}</dd>
              </div>
            );
          })}
        </dl>

        <div className="mt-6 rounded-xl ring-1 ring-u-rule">
          <p className="border-b border-u-rule px-4 py-2.5 text-[12px] font-semibold text-u-ink-2">Coming up</p>
          {[
            ["Binary search tree assignment", "Oct 17", "12%"],
            ["Quiz 4: Heaps", "Oct 22", "3%"],
            ["Project milestone 2", "Nov 03", "10%"],
          ].map(([t, d, w]) => (
            <div
              key={t}
              className="flex items-center gap-3 border-b border-u-rule px-4 py-2.5 text-[13px] last:border-0"
            >
              <span className="size-[15px] rounded-full border-[1.5px] border-[#c4c6d6]" />
              <span className="flex-1 truncate">{t}</span>
              <span className="text-u-mute tabular-nums">{d}</span>
              <span className="w-9 text-right text-u-ink-2 tabular-nums">{w}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-5 flex items-center gap-1.5 text-[14px] font-semibold"
          aria-expanded={open}
        >
          <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronRight size={15} />
          </motion.span>
          Week 6 notes: Trees
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease }}
              className="ml-6 list-disc space-y-1 overflow-hidden pt-2 text-[13px] leading-relaxed text-u-ink-2 marker:text-u-mute"
            >
              <li>A BST keeps left &lt; node &lt; right, so search is O(h).</li>
              <li>
                Height can degrade to O(n). <mark className="rounded bg-u-lavender/70 px-1">Ask about AVL on Thu</mark>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/* 2. Priority engine ---------------------------------------------------- */
const queue: { id: number; title: string; course: CourseCode; days: number; weight: number }[] = [
  { id: 1, title: "Read ch. 9", course: "HIST 140", days: 1, weight: 2 },
  { id: 2, title: "Weekly quiz", course: "MATH 201", days: 2, weight: 1 },
  { id: 3, title: "Midterm review sheet", course: "PHYS 110", days: 2, weight: 25 },
  { id: 4, title: "BST assignment", course: "CS 220", days: 3, weight: 12 },
  { id: 5, title: "Essay outline", course: "HIST 140", days: 6, weight: 15 },
];
const dueLabel = (d: number) => (d === 1 ? "Tomorrow" : `In ${d} days`);

export function PriorityPanel() {
  const [mode, setMode] = useState<"due" | "priority">("priority");
  const rows = queue
    .map((q) => ({ ...q, score: priorityScore(q.weight, q.days) }))
    .sort((a, b) => (mode === "due" ? a.days - b.days || a.id - b.id : b.score - a.score));

  return (
    <Frame>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-u-rule px-4 py-3">
        <span className="flex items-center gap-2 text-[13px] font-semibold">
          <ArrowDownWideNarrow size={15} className="text-u-brand" /> Sort tasks by
        </span>
        <div className="relative flex rounded-lg bg-u-sunk p-0.5 text-[12.5px] font-semibold" role="group">
          {(["due", "priority"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              className={`relative z-10 rounded-md px-3 py-1.5 transition-colors ${mode === m ? "text-u-ink" : "text-u-mute hover:text-u-ink"}`}
            >
              {mode === m && (
                <motion.span
                  layoutId="sort-pill"
                  className="absolute inset-0 -z-10 rounded-md bg-white shadow-sm ring-1 ring-black/5"
                  transition={{ duration: 0.3, ease }}
                />
              )}
              {m === "due" ? "Due date" : "Priority"}
            </button>
          ))}
        </div>
      </div>
      <ul className="p-2">
        {rows.map((r, i) => {
          const tone = scoreTone(r.score);
          return (
            <motion.li
              layout
              key={r.id}
              transition={{ duration: 0.45, ease }}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] odd:bg-[#fafafc]"
            >
              <span className="w-4 text-[12px] font-semibold text-u-mute tabular-nums">{i + 1}</span>
              <span className="flex-1 truncate font-medium">{r.title}</span>
              <span className="hidden sm:inline">
                <CourseChip code={r.course} />
              </span>
              <span className="hidden w-20 text-u-ink-2 md:inline">{dueLabel(r.days)}</span>
              <span className="w-10 text-right text-u-ink-2 tabular-nums">{r.weight}%</span>
              <span className={`w-14 rounded-md py-0.5 text-center text-[12px] font-bold tabular-nums ${tone.text} bg-u-sunk`}>
                {r.score}
              </span>
            </motion.li>
          );
        })}
      </ul>
      <p className="border-t border-u-rule px-5 py-3.5 text-[12.5px] leading-relaxed text-u-mute">
        {mode === "due"
          ? "Sorted by date, a 1% quiz sits above a midterm review worth 25%."
          : "Priority weighs each task’s share of your grade against the time left."}
      </p>
    </Frame>
  );
}

/* 3. Grade calculator --------------------------------------------------- */
const parts = [
  { name: "Labs", weight: 20, score: 86 },
  { name: "Homework", weight: 15, score: 92 },
  { name: "Midterm", weight: 25, score: 71 },
  { name: "Lab report 3", weight: 10, score: 80 },
];
const finalWeight = 30;
const targets = [
  { label: "B+", min: 87 },
  { label: "B", min: 83 },
  { label: "B−", min: 80 },
  { label: "C+", min: 77 },
];

export function GradePanel() {
  const [target, setTarget] = useState(targets[1]);
  const earned = parts.reduce((s, p) => s + (p.weight * p.score) / 100, 0);
  const needed = (target.min - earned) / (finalWeight / 100);
  const reachable = needed <= 100;

  return (
    <Frame>
      <Crumbs items={["Grades", "PHYS 110 · Mechanics"]} />
      <div className="grid sm:grid-cols-[1fr_220px]">
        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-[1fr_56px_56px] px-2 pb-2 text-[11px] font-medium text-u-mute">
            <span>Assessment</span>
            <span className="text-right">Weight</span>
            <span className="text-right">Score</span>
          </div>
          {parts.map((p) => (
            <div
              key={p.name}
              className="grid grid-cols-[1fr_56px_56px] items-center rounded-lg px-2 py-2.5 text-[13px] odd:bg-[#fafafc]"
            >
              <span>{p.name}</span>
              <span className="text-right text-u-mute tabular-nums">{p.weight}%</span>
              <span className="text-right font-semibold tabular-nums">{p.score}</span>
            </div>
          ))}
          <div className="mt-1 grid grid-cols-[1fr_56px_56px] items-center rounded-lg border border-dashed border-u-brand/40 bg-u-brand-soft/50 px-2 py-2.5 text-[13px]">
            <span className="font-semibold text-u-brand">Final exam</span>
            <span className="text-right text-u-mute tabular-nums">{finalWeight}%</span>
            <span className="text-right font-semibold text-u-brand">?</span>
          </div>
        </div>
        <div className="border-t border-u-rule bg-[#fafafc] p-5 sm:border-l sm:border-t-0">
          <p className="text-[12px] font-medium text-u-mute">I want to finish with</p>
          <div className="mt-2 grid grid-cols-4 gap-1">
            {targets.map((t) => (
              <button
                key={t.label}
                onClick={() => setTarget(t)}
                aria-pressed={target.label === t.label}
                className={`rounded-md py-1.5 text-[13px] font-bold transition-colors duration-200 ${target.label === t.label ? "bg-u-ink text-white" : "bg-white text-u-ink-2 ring-1 ring-u-rule hover:ring-u-ink/30"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="mt-6 text-[12px] font-medium text-u-mute">You need on the final</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={target.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease }}
              className={`font-manrope text-[44px] font-extrabold leading-none tracking-[-0.03em] tabular-nums ${reachable ? "text-u-ink" : "text-[#b23f1e]"}`}
            >
              {reachable ? `${needed.toFixed(1)}%` : "101%+"}
            </motion.p>
          </AnimatePresence>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-u-sunk">
            <motion.div
              animate={{ width: `${Math.min(needed, 100)}%` }}
              transition={{ duration: 0.45, ease }}
              className={`h-full rounded-full ${reachable ? "bg-u-brand" : "bg-u-coral"}`}
            />
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-u-mute">
            {reachable ? `Based on ${100 - finalWeight}% of the course graded so far.` : "Out of reach. Try a lower target."}
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* 4. Syllabus import ---------------------------------------------------- */
const extracted = [
  { t: "Homework 1–10", d: "Fridays", w: "20%" },
  { t: "Midterm exam", d: "Oct 16", w: "25%" },
  { t: "Course project", d: "Nov 21", w: "25%" },
  { t: "Final exam", d: "Dec 12", w: "30%" },
];

export function ImportPanel() {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-[0.8fr_1fr]">
      <Frame className="p-5">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-u-ink-2">
          <FileText size={14} className="text-u-brand" /> CS220_syllabus.pdf
        </div>
        <div className="mt-4 space-y-2" aria-hidden="true">
          <div className="h-2.5 w-2/3 rounded bg-u-ink/80" />
          <div className="h-1.5 w-full rounded bg-u-sunk" />
          <div className="h-1.5 w-11/12 rounded bg-u-sunk" />
          <div className="h-1.5 w-4/5 rounded bg-u-sunk" />
          <div className="pt-2" />
          <div className="h-2 w-1/3 rounded bg-u-ink/60" />
          {[0.85, 0.7, 0.78, 0.6].map((w, i) => (
            <motion.div
              key={i}
              initial={{ backgroundColor: "#eeeef4" }}
              animate={{ backgroundColor: "#d7d9ff" }}
              transition={{ duration: 0.3, delay: 0.3 + i * 0.25 }}
              className="h-1.5 rounded"
              style={{ width: `${w * 100}%` }}
            />
          ))}
          <div className="pt-2" />
          <div className="h-1.5 w-full rounded bg-u-sunk" />
          <div className="h-1.5 w-3/4 rounded bg-u-sunk" />
        </div>
      </Frame>
      <Frame>
        <div className="flex items-center gap-2 border-b border-u-rule px-4 py-3 text-[13px] font-semibold">
          <Sparkles size={14} className="text-u-brand" /> Found in your syllabus
        </div>
        <ul className="p-2">
          {extracted.map((e, i) => (
            <motion.li
              key={e.t}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease, delay: 0.4 + i * 0.25 }}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px]"
            >
              <span className="flex size-[18px] items-center justify-center rounded-full bg-u-brand-soft text-u-brand">
                <Check size={11} strokeWidth={3} />
              </span>
              <span className="flex-1 font-medium">{e.t}</span>
              <span className="text-u-mute">{e.d}</span>
              <span className="w-10 text-right font-semibold tabular-nums">{e.w}</span>
            </motion.li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-u-rule px-4 py-3">
          <span className="text-[12px] text-u-mute">Edit anything before saving</span>
          <span className="rounded-lg bg-u-brand px-3 py-1.5 text-[12.5px] font-semibold text-white">Add to CS 220</span>
        </div>
      </Frame>
    </div>
  );
}

/* 5. Group workspace ---------------------------------------------------- */
export function GroupPanel() {
  return (
    <Frame>
      <div className="flex items-center justify-between border-b border-u-rule px-4 py-2.5">
        <span className="text-[13px] font-semibold">BST project team</span>
        <div className="flex -space-x-1.5">
          <Avatar name="Maya" tone="bg-u-brand" />
          <Avatar name="Jonah" tone="bg-u-ink" />
          <Avatar name="Priya" tone="bg-u-mute" />
        </div>
      </div>
      <div className="grid gap-px bg-u-rule sm:grid-cols-3">
        {[
          { col: "To do", items: [["Write report intro", "Maya", "bg-u-brand"]] },
          {
            col: "In progress",
            items: [
              ["Insert & delete", "Jonah", "bg-u-ink"],
              ["Unit tests", "Priya", "bg-u-mute"],
            ],
          },
          { col: "Done", items: [["Pick dataset", "Priya", "bg-u-mute"]] },
        ].map((c) => (
          <div key={c.col} className="bg-[#fafafc] p-3">
            <p className="px-1 text-[11.5px] font-semibold text-u-mute">
              {c.col} <span className="ml-1 font-normal">{c.items.length}</span>
            </p>
            <div className="mt-2 space-y-2">
              {c.items.map(([t, who, tone]) => (
                <div key={t} className="rounded-lg bg-white p-3 text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-u-rule">
                  <p className={`font-medium ${c.col === "Done" ? "text-u-mute line-through" : ""}`}>{t}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <CourseChip code="CS 220" />
                    <Avatar name={who} tone={tone} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-3 border-t border-u-rule p-4">
        <Avatar name="Jonah" tone="bg-u-ink" />
        <div className="text-[13px]">
          <p>
            <span className="font-semibold">Jonah</span>{" "}
            <span className="text-u-mute">commented on Insert &amp; delete</span>
          </p>
          <p className="mt-1 text-u-ink-2">Pushed the rotation fix. @Maya can you add it to the write-up?</p>
          <p className="mt-2 flex items-center gap-1 text-[12px] text-u-mute">
            <MessageSquare size={12} /> Reply
          </p>
        </div>
      </div>
    </Frame>
  );
}
