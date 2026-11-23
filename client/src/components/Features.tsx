import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Calculator, FileUp, Gauge, Users } from "lucide-react";
import { CoursePanel, GradePanel, GroupPanel, ImportPanel, PriorityPanel } from "./Panels";
import { Eyebrow, Reveal, ease } from "./ui";

const tabs = [
  {
    id: "hubs",
    icon: BookOpen,
    label: "Course hubs",
    body: "Each course gets a home: schedule, instructor details, lecture notes and every assignment, written in flexible pages and blocks.",
    Panel: CoursePanel,
  },
  {
    id: "priority",
    icon: Gauge,
    label: "Priority engine",
    body: "Every task gets a score from its grade weight and time left, so the work that moves your grade rises to the top.",
    Panel: PriorityPanel,
  },
  {
    id: "grades",
    icon: Calculator,
    label: "Grade calculator",
    body: "Enter scores as they come back and see exactly what you need on the next exam to hit the grade you want.",
    Panel: GradePanel,
  },
  {
    id: "import",
    icon: FileUp,
    label: "Syllabus import",
    body: "Upload a syllabus PDF and UniVerse pulls out the dates and weights. Review the list, edit anything, then add it.",
    Panel: ImportPanel,
  },
  {
    id: "groups",
    icon: Users,
    label: "Group workspaces",
    body: "Share a space with classmates, assign tasks, leave comments and get an email when something lands on your plate.",
    Panel: GroupPanel,
  },
];

export default function Features() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section id="features" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="max-w-[720px]">
        <Eyebrow>Features</Eyebrow>
        <h2 className="mt-4 font-manrope text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[52px]">
          A flexible workspace that understands school.
        </h2>
        <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-u-ink-2">
          The pages and blocks you expect from a modern workspace, plus the things a general-purpose tool doesn’t know
          about: courses, weights, grades and deadlines.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-12">
        {/* Tab list */}
        <div role="tablist" aria-label="Features" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
          {tabs.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls="feature-panel"
                onClick={() => setActive(t.id)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-left transition-colors duration-200 lg:rounded-none lg:border-l-2 lg:px-6 lg:py-5 ${
                  on
                    ? "bg-u-ink text-white lg:border-transparent lg:bg-transparent lg:text-u-ink"
                    : "bg-white text-u-ink-2 ring-1 ring-u-rule hover:text-u-ink lg:border-u-rule lg:bg-transparent lg:ring-0"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="feature-rail"
                    className="absolute -left-[2px] top-0 hidden h-full w-[2px] bg-u-brand lg:block"
                    transition={{ duration: 0.35, ease }}
                  />
                )}
                <span className="flex items-center gap-3 font-manrope text-[15px] font-bold lg:text-[18px]">
                  <t.icon size={18} className={`hidden lg:block ${on ? "text-u-brand" : "text-u-mute"}`} />
                  {t.label}
                </span>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="hidden overflow-hidden pl-[30px] text-[15px] leading-relaxed text-u-ink-2 lg:block"
                    >
                      <span className="block pt-2">{t.body}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        {/* Stage */}
        <div>
          <p className="mb-5 text-[15px] leading-relaxed text-u-ink-2 lg:hidden">{current.body}</p>
          <div
            id="feature-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="relative overflow-hidden rounded-[28px] bg-u-sunk p-4 sm:p-10 lg:min-h-[600px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease }}
              >
                <current.Panel />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
