import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, FileText, Gauge } from "lucide-react";
import { AppMock } from "./AppMock";
import { Button, ease } from "./ui";
import {useNavigate} from "react-router-dom";

export default function Hero() {
    const navigate = useNavigate();
    const reduce = useReducedMotion();
    const { scrollY } = useScroll();
    const tilt = useSpring(useTransform(scrollY, [0, 520], [9, 0]), { stiffness: 120, damping: 24 });
    const scale = useSpring(useTransform(scrollY, [0, 520], [0.95, 1]), { stiffness: 120, damping: 24 });

    const line = (delay: number) => ({
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease, delay },
    });

    return (
        <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
            <div className="mx-auto max-w-[1240px] px-5 text-center sm:px-8">
                <motion.p
                    {...line(0)}
                    className="mx-auto inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3.5 text-[13px] font-medium text-u-ink-2 ring-1 ring-u-rule"
                >
          <span className="rounded-full bg-u-brand-soft px-2 py-0.5 text-[12px] font-semibold text-u-brand">
            For students
          </span>
                    Courses, tasks, notes and grades in one workspace
                </motion.p>

                <h1 className="mx-auto mt-7 max-w-[13ch] font-manrope text-[46px] font-extrabold leading-[0.98] tracking-[-0.045em] text-u-ink sm:text-[72px] lg:text-[92px]">
                    <motion.span {...line(0.08)} className="block">
                        Your whole
                    </motion.span>
                    <motion.span {...line(0.16)} className="block">
                        semester,{" "}
                        <span className="relative inline-block text-u-brand">
              sorted.
              <svg
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.12em] left-0 h-[0.2em] w-full"
                  aria-hidden="true"
              >
                <motion.path
                    d="M3 16 C 70 6, 150 4, 297 12"
                    fill="none"
                    stroke="var(--color-u-lavender)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: reduce ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, ease, delay: 0.7 }}
                />
              </svg>
            </span>
                    </motion.span>
                </h1>

                <motion.p
                    {...line(0.26)}
                    className="mx-auto mt-7 max-w-[560px] text-[17px] leading-[1.6] text-u-ink-2 sm:text-[19px]"
                >
                    UniVerse is the workspace built for students. Notes, courses, deadlines and grades live together, and every
                    task is ranked by how much it actually matters.
                </motion.p>

                <motion.div {...line(0.34)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button onClick={() => navigate("/register")} className="w-full sm:w-auto">
                        Get started
                        <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Button>
                    <Button href="#features" variant="secondary" className="w-full sm:w-auto">
                        See how it works
                    </Button>
                </motion.div>
            </div>

            {/* Product preview sitting on the brand band */}
            <div id="product" className="relative mt-16 sm:mt-20">
                <div className="absolute inset-x-0 bottom-0 top-[22%] bg-u-brand" aria-hidden="true">
                    <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#fff_1px,transparent_1px)] bg-size-[22px_22px]" />
                </div>
                <div className="relative mx-auto max-w-[1240px] px-5 pb-16 sm:px-8 sm:pb-24 perspective-[1800px]">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease, delay: 0.4 }}
                        style={reduce ? undefined : { rotateX: tilt, scale, transformOrigin: "50% 0%" }}
                        className="relative"
                    >
                        <AppMock />

                        <motion.div
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, ease, delay: 1.1 }}
                            className="absolute -left-6 top-[38%] hidden w-[236px] rounded-2xl bg-white p-4 text-left shadow-[0_18px_40px_-16px_rgb(0_0_0/0.3)] ring-1 ring-black/5 xl:block"
                        >
                            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#b23f1e]">
                                <Gauge size={14} /> Priority 92
                            </div>
                            <p className="mt-1.5 text-[13px] leading-snug text-u-ink-2">
                                Due today and worth 8% of your grade, so it goes to the top.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, ease, delay: 1.25 }}
                            className="absolute -right-6 bottom-[14%] hidden w-[220px] rounded-2xl bg-u-ink p-4 text-left text-white shadow-[0_18px_40px_-16px_rgb(0_0_0/0.4)] xl:block"
                        >
                            <div className="flex items-center gap-2 text-[12px] font-semibold text-u-lavender">
                                <FileText size={14} /> CS220_syllabus.pdf
                            </div>
                            <p className="mt-1.5 text-[13px] leading-snug text-white/75">
                                14 deadlines and 6 grade weights added to your course.
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
