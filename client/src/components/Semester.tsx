import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FileText, Gauge, GraduationCap, Target } from "lucide-react";
import { Eyebrow, Reveal, ease, item, stagger } from "./ui";

const stages = [
  {
    when: "Week 1",
    title: "Set up in an afternoon",
    body: "Import each syllabus. Courses, deadlines and grade weights are in place before the first lecture.",
    icon: FileText,
    chip: "4 courses · 38 deadlines added",
  },
  {
    when: "Weeks 2–7",
    title: "Start with what counts",
    body: "Open Today each morning. Your queue is already ranked, so you never wonder where to begin.",
    icon: Gauge,
    chip: "Midterm review · Priority 88",
  },
  {
    when: "Midterms",
    title: "Know where you stand",
    body: "Log scores as they come back and see a current grade for every course, weighted correctly.",
    icon: GraduationCap,
    chip: "PHYS 110 · 79% · C+",
  },
  {
    when: "Finals",
    title: "Aim with precision",
    body: "See the exact score you need on each final and spend your study hours where they matter.",
    icon: Target,
    chip: "Need 87.5% for a B",
  },
];

export default function Semester() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="semester" className="border-y border-u-rule bg-white">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <Eyebrow>How it fits</Eyebrow>
            <h2 className="mt-4 font-manrope text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[52px]">
              From syllabus week to the last final.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[460px] text-[17px] leading-relaxed text-u-ink-2 lg:ml-auto">
              UniVerse is useful on day one and more useful every week after, as your grades and deadlines fill in.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16 sm:mt-20">
          {/* Progress rail */}
          <div className="absolute left-[11px] top-2 h-[calc(100%-16px)] w-px bg-u-rule lg:left-0 lg:top-[11px] lg:h-px lg:w-full" aria-hidden="true">
            <motion.div
              style={{ scaleY: fill }}
              className="absolute inset-0 origin-top bg-u-brand lg:hidden"
            />
            <motion.div
              style={{ scaleX: fill }}
              className="absolute inset-0 hidden origin-left bg-u-brand lg:block"
            />
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-12 lg:grid-cols-4 lg:gap-8"
          >
            {stages.map((s) => (
              <motion.li key={s.when} variants={item} className="relative pl-12 lg:pl-0 lg:pt-12">
                <span className="absolute left-0 top-0 flex size-[23px] items-center justify-center rounded-full bg-white ring-1 ring-u-rule">
                  <span className="size-2 rounded-full bg-u-brand" />
                </span>
                <p className="font-manrope text-[13px] font-bold uppercase tracking-[0.12em] text-u-brand">{s.when}</p>
                <h3 className="mt-3 font-manrope text-[22px] font-extrabold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-u-ink-2">{s.body}</p>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease }}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-u-canvas px-3 py-2 font-inter text-[12.5px] font-medium text-u-ink ring-1 ring-u-rule"
                >
                  <s.icon size={14} className="text-u-brand" />
                  {s.chip}
                </motion.div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
