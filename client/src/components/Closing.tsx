import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { Button, Eyebrow, Logo, Reveal, ease } from "./ui";
import {useNavigate} from "react-router-dom";

const faqs = [
  {
    q: "Is UniVerse free?",
    a: "Yes. You can get started for free and set up all of your courses, tasks and notes without paying.",
  },
  {
    q: "How is it different from Notion?",
    a: "You get the same flexible pages and blocks, plus things a general tool doesn’t know about: courses, grade weights, a priority score for every task and a grade calculator that updates as you go.",
  },
  {
    q: "How is the priority score calculated?",
    a: "It blends how much a task counts toward your grade with how soon it is due. A heavily weighted task due soon ranks highest; small tasks far away rank lowest.",
  },
  {
    q: "Does it work with my syllabus?",
    a: "Upload the course PDF and UniVerse extracts the dates and weights. If your syllabus is unusual, you can enter or edit everything by hand.",
  },
  {
    q: "Can I work with classmates?",
    a: "Yes. Pages can be private or shared. Group spaces have assignable tasks, comments and email notifications when someone assigns you something.",
  },
  {
    q: "Is my account secure?",
    a: "You can turn on two-factor authentication with any authenticator app from your account settings.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 font-manrope text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[48px]">
            Questions, answered.
          </h2>
          <p className="mt-5 text-[16px] text-u-ink-2">
            Something else?{" "}
            <a
              href="mailto:sanithumalhiru@gmail.com"
              className="font-semibold text-u-ink underline decoration-u-rule decoration-2 underline-offset-4 transition-colors hover:decoration-u-brand"
            >
              Email the team
            </a>
          </p>
        </Reveal>
        <Reveal delay={0.1} className="border-t border-u-rule">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-u-rule">
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-manrope text-[18px] font-bold tracking-[-0.01em] transition-colors hover:text-u-brand"
                  >
                    {f.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease }}
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? "bg-u-ink text-white" : "bg-u-sunk text-u-ink"}`}
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[60ch] pb-6 text-[16px] leading-relaxed text-u-ink-2">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

export function Cta() {
  const navigate = useNavigate();
  return (
    <section className="px-5 pb-6 sm:px-8">
      <Reveal className="relative mx-auto max-w-[1240px] overflow-hidden rounded-4xl bg-u-brand px-6 py-20 text-center text-white sm:py-28">
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#fff_1px,transparent_1px)] bg-size-[22px_22px]" aria-hidden="true" />
        <div className="relative">
          <h2 className="mx-auto max-w-[14ch] font-manrope text-[40px] font-extrabold leading-none tracking-[-0.04em] sm:text-[68px]">
            Start this semester <span className="text-u-lavender">organized.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[440px] text-[17px] leading-relaxed text-white/75">
            Add your courses, import a syllabus and see your first priority queue in minutes.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button onClick={() => navigate("/register")} variant="light" className="w-full sm:w-auto">
              Get started
              <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
            <a
                onClick={() => navigate("/login")}
              className="inline-flex h-12 items-center px-5 font-manrope text-[15px] font-bold text-white/85 transition-colors hover:text-white"
            >
              Sign in
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const cols = [
  { h: "Product", l: [["Features", "#features"], ["How it fits", "#semester"], ["Groups", "#groups"], ["FAQ", "#faq"]] },
  { h: "Account", l: [["Sign in", "/login"], ["Get started", "/register"]] },
  { h: "Legal", l: [["Terms", "#"], ["Privacy", "#"], ["Cookies", "#"]] },
];

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1240px] px-5 pb-20 pt-16 sm:px-8">
      <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-u-ink-2">
            The workspace built for students. Courses, tasks, notes and grades in one place.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.h}>
              <p className="font-manrope text-[13px] font-bold uppercase tracking-[0.12em] text-u-mute">{c.h}</p>
              <ul className="mt-4 space-y-3">
                {c.l.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-[15px] text-u-ink-2 transition-colors hover:text-u-ink">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-16 flex flex-col justify-between gap-3 border-t border-u-rule pt-6 text-[13px] text-u-mute sm:flex-row">
        <p>© {new Date().getFullYear()} UniVerse</p>
        <a href="mailto:sanithumalhiru@gmail.com" className="hover:text-u-ink">
          sanithumalhiru@gmail.com
        </a>
      </div>
    </footer>
  );
}
