import { useState } from "react";
import { motion } from "framer-motion";
import {
    Bell,
    CalendarDays,
    Check,
    ChevronDown,
    GraduationCap,
    Home,
    Inbox,
    ListChecks,
    Plus,
    Search,
    Sun,
} from "lucide-react";
import { Avatar, CourseChip, Mark, courseColors, type CourseCode } from "./ui";

type Task = { id: number; title: string; course: CourseCode; due: string; weight: number; score: number };

const tasks: Task[] = [
    { id: 1, title: "Problem set 6: integration by parts", course: "MATH 201", due: "Today", weight: 8, score: 92 },
    { id: 2, title: "Midterm review sheet", course: "PHYS 110", due: "Thu", weight: 25, score: 88 },
    { id: 3, title: "Binary search tree assignment", course: "CS 220", due: "Fri", weight: 12, score: 74 },
    { id: 4, title: "Lab report 3 draft", course: "PHYS 110", due: "Mon", weight: 10, score: 58 },
    { id: 5, title: "Read ch. 9, Revolutions of 1848", course: "HIST 140", due: "Tomorrow", weight: 2, score: 41 },
];

export function scoreTone(s: number) {
    if (s >= 85) return { bar: "bg-u-coral", text: "text-[#b23f1e]" };
    if (s >= 60) return { bar: "bg-u-brand", text: "text-u-brand" };
    return { bar: "bg-[#c4c6d6]", text: "text-u-mute" };
}

const week = [
    { d: "Mon", n: 13, dots: ["CS 220"] },
    { d: "Tue", n: 14, dots: ["MATH 201", "HIST 140"], today: true },
    { d: "Wed", n: 15, dots: [] },
    { d: "Thu", n: 16, dots: ["PHYS 110"] },
    { d: "Fri", n: 17, dots: ["CS 220", "MATH 201"] },
    { d: "Sat", n: 18, dots: [] },
    { d: "Sun", n: 19, dots: ["HIST 140"] },
] as { d: string; n: number; dots: CourseCode[]; today?: boolean }[];

const grades: { code: CourseCode; pct: number; letter: string }[] = [
    { code: "CS 220", pct: 91, letter: "A−" },
    { code: "MATH 201", pct: 84, letter: "B" },
    { code: "PHYS 110", pct: 79, letter: "C+" },
    { code: "HIST 140", pct: 88, letter: "B+" },
];

function SideItem({ icon: Icon, label, count, active }: { icon: typeof Home; label: string; count?: number; active?: boolean }) {
    return (
        <div
            className={`flex h-8 items-center gap-2.5 rounded-lg px-2 text-[13px] ${active ? "bg-white font-semibold text-u-ink shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-black/5" : "text-u-ink-2"}`}
        >
            <Icon size={15} strokeWidth={2} className={active ? "text-u-brand" : "text-u-mute"} />
            {label}
            {count != null && <span className="ml-auto text-[11px] font-medium text-u-mute">{count}</span>}
        </div>
    );
}

export function AppMock() {
    const [done, setDone] = useState<number[]>([]);
    const toggle = (id: number) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

    return (
        <div className="overflow-hidden rounded-[18px] bg-white font-inter text-u-ink shadow-[0_40px_80px_-30px_rgb(20_22_58/0.35),0_0_0_1px_rgb(0_0_0/0.06)]">
            <div className="flex">
                {/* Sidebar */}
                <aside className="hidden w-57 shrink-0 border-r border-u-rule bg-[#fafafc] p-3 md:block">
                    <div className="flex h-9 items-center gap-2 rounded-lg px-1.5">
                        <Mark className="size-5" />
                        <span className="text-[13px] font-semibold">Maya’s Fall ’25</span>
                        <ChevronDown size={14} className="ml-auto text-u-mute" />
                    </div>
                    <div className="mt-2 flex h-8 items-center gap-2 rounded-lg bg-white px-2 text-[12.5px] text-u-mute ring-1 ring-u-rule">
                        <Search size={13} /> Search
                        <kbd className="ml-auto rounded border border-u-rule px-1 font-inter text-[10px]">⌘K</kbd>
                    </div>
                    <div className="mt-3 space-y-0.5">
                        <SideItem icon={Home} label="Home" />
                        <SideItem icon={Sun} label="Today" count={5} active />
                        <SideItem icon={Inbox} label="Inbox" count={2} />
                        <SideItem icon={CalendarDays} label="Calendar" />
                        <SideItem icon={GraduationCap} label="Grades" />
                    </div>
                    <p className="mt-5 px-2 text-[11px] font-semibold uppercase tracking-wider text-u-mute">Courses</p>
                    <div className="mt-1.5 space-y-0.5">
                        {(
                            [
                                ["MATH 201", "Calculus II"],
                                ["CS 220", "Data Structures"],
                                ["PHYS 110", "Mechanics"],
                                ["HIST 140", "Modern Europe"],
                            ] as [CourseCode, string][]
                        ).map(([c, n]) => (
                            <div key={c} className="flex h-8 items-center gap-2.5 rounded-lg px-2 text-[13px] text-u-ink-2">
                                <span className={`size-2.5 rounded-[3px] ${courseColors[c].dot}`} />
                                {n}
                            </div>
                        ))}
                    </div>
                    <p className="mt-5 px-2 text-[11px] font-semibold uppercase tracking-wider text-u-mute">Groups</p>
                    <div className="mt-1.5 flex h-8 items-center gap-2 rounded-lg px-2 text-[13px] text-u-ink-2">
                        <span className="size-2.5 rounded-full border-2 border-u-brand" />
                        BST project team
                    </div>
                </aside>

                {/* Main */}
                <div className="min-w-0 flex-1">
                    <div className="flex h-12 items-center gap-4 border-b border-u-rule px-4 sm:px-5">
                        <div className="flex items-center gap-1 text-[13px]">
                            {["List", "Board", "Calendar"].map((t, i) => (
                                <span
                                    key={t}
                                    className={`rounded-md px-2.5 py-1 ${i === 0 ? "bg-u-sunk font-semibold text-u-ink" : "text-u-mute"}`}
                                >
                  {t}
                </span>
                            ))}
                        </div>
                        <div className="ml-auto flex items-center gap-3">
                            <div className="hidden -space-x-1.5 sm:flex">
                                <Avatar name="Jonah" tone="bg-u-ink" />
                                <Avatar name="Priya" tone="bg-u-mute" />
                            </div>
                            <Bell size={16} className="hidden text-u-mute sm:block" />
                            <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-u-brand px-3 text-[12.5px] font-semibold text-white">
                <Plus size={14} /> New
              </span>
                        </div>
                    </div>

                    <div className="p-4 sm:p-6">
                        <p className="text-[12.5px] text-u-mute">Tuesday, October 14</p>
                        <h3 className="mt-1 font-manrope text-[22px] font-extrabold tracking-[-0.02em] sm:text-[26px]">
                            Good morning, Maya
                        </h3>

                        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_264px]">
                            {/* Priority queue */}
                            <div className="rounded-xl ring-1 ring-u-rule">
                                <div className="flex items-center justify-between px-4 py-3">
                  <span className="flex items-center gap-2 text-[13px] font-semibold">
                    <ListChecks size={15} className="text-u-brand" /> Priority queue
                  </span>
                                    <span className="text-[11.5px] text-u-mute">Sorted by impact</span>
                                </div>
                                <div className="hidden grid-cols-[minmax(0,1fr)_84px_70px_56px_88px] gap-3 border-y border-u-rule bg-[#fafafc] px-4 py-2 text-[11px] font-medium text-u-mute sm:grid">
                                    <span>Task</span>
                                    <span>Course</span>
                                    <span>Due</span>
                                    <span>Weight</span>
                                    <span>Priority</span>
                                </div>
                                <ul>
                                    {tasks.map((t) => {
                                        const isDone = done.includes(t.id);
                                        const tone = scoreTone(t.score);
                                        return (
                                            <li
                                                key={t.id}
                                                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-u-rule px-4 py-2.5 text-[13px] last:border-0 sm:grid-cols-[minmax(0,1fr)_84px_70px_56px_88px]"
                                            >
                                                <button
                                                    onClick={() => toggle(t.id)}
                                                    className="flex min-w-0 items-center gap-2.5 text-left"
                                                    aria-pressed={isDone}
                                                    aria-label={`Mark "${t.title}" as ${isDone ? "not done" : "done"}`}
                                                >
                                                    <motion.span
                                                        animate={{ scale: isDone ? [1, 1.18, 1] : 1 }}
                                                        transition={{ duration: 0.25 }}
                                                        className={`flex size-4.25 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${isDone ? "border-u-brand bg-u-brand text-white" : "border-[#c4c6d6] hover:border-u-brand"}`}
                                                    >
                                                        {isDone && <Check size={11} strokeWidth={3} />}
                                                    </motion.span>
                                                    <span
                                                        className={`truncate transition-colors duration-200 ${isDone ? "text-u-mute line-through" : ""}`}
                                                    >
                            {t.title}
                          </span>
                                                </button>
                                                <span className="hidden sm:block">
                          <CourseChip code={t.course} />
                        </span>
                                                <span
                                                    className={`hidden text-[12.5px] sm:block ${t.due === "Today" ? "font-semibold text-[#b23f1e]" : "text-u-ink-2"}`}
                                                >
                          {t.due}
                        </span>
                                                <span className="hidden text-[12.5px] tabular-nums text-u-ink-2 sm:block">{t.weight}%</span>
                                                <span className="flex items-center gap-2">
                          <span className="hidden h-1.5 w-10 overflow-hidden rounded-full bg-u-sunk sm:block">
                            <span className={`block h-full rounded-full ${tone.bar}`} style={{ width: `${t.score}%` }} />
                          </span>
                          <span className={`text-[12.5px] font-semibold tabular-nums ${tone.text}`}>{t.score}</span>
                        </span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Right column */}
                            <div className="hidden space-y-5 lg:block">
                                <div className="rounded-xl p-4 ring-1 ring-u-rule">
                                    <p className="text-[13px] font-semibold">This week</p>
                                    <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                                        {week.map((w) => (
                                            <div
                                                key={w.d}
                                                className={`rounded-lg py-1.5 ${w.today ? "bg-u-ink text-white" : "text-u-ink-2"}`}
                                            >
                                                <p className={`text-[10px] ${w.today ? "text-white/70" : "text-u-mute"}`}>{w.d[0]}</p>
                                                <p className="text-[13px] font-semibold tabular-nums">{w.n}</p>
                                                <div className="mt-1 flex h-1.5 justify-center gap-0.5">
                                                    {w.dots.map((c) => (
                                                        <span key={c} className={`size-1.5 rounded-full ${courseColors[c].dot}`} />
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="rounded-xl p-4 ring-1 ring-u-rule">
                                    <div className="flex items-baseline justify-between">
                                        <p className="text-[13px] font-semibold">Grade outlook</p>
                                        <p className="text-[11.5px] text-u-mute">Current</p>
                                    </div>
                                    <ul className="mt-3 space-y-3">
                                        {grades.map((g) => (
                                            <li key={g.code} className="text-[12.5px]">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-u-ink-2">{g.code}</span>
                                                    <span className="tabular-nums">
                            <span className="text-u-mute">{g.pct}%</span>
                            <span className="ml-2 inline-block w-6 text-right font-semibold">{g.letter}</span>
                          </span>
                                                </div>
                                                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-u-sunk">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${g.pct}%` }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                                        className={`h-full rounded-full ${courseColors[g.code].dot}`}
                                                    />
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
