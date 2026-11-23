import { motion } from "framer-motion";
import { ease } from "./ui";

const tools = ["a learning portal", "a calendar", "a notes app", "a to-do list", "a grades spreadsheet"];

function Struck({ children, i }: { children: string; i: number }) {
  return (
    <span className="relative inline-block whitespace-nowrap text-u-ink">
      {children}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.45, ease, delay: 0.3 + i * 0.12 }}
        className="absolute left-0 right-0 top-[54%] h-[0.09em] origin-left rounded-full bg-u-brand"
      />
    </span>
  );
}

export default function Statement() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 sm:py-36">
      <div className="grid gap-10 lg:grid-cols-[200px_1fr]">
        <p className="font-manrope text-[13px] font-bold uppercase tracking-[0.14em] text-u-mute">The problem</p>
        <div>
          <p className="max-w-[26ch] font-manrope text-[32px] font-bold leading-[1.18] tracking-[-0.03em] text-u-mute sm:text-[46px] lg:text-[54px]">
            Most students run their semester across{" "}
            {tools.map((t, i) => (
              <span key={t}>
                <Struck i={i}>{t}</Struck>
                {i < tools.length - 2 ? ", " : i === tools.length - 2 ? " and " : ". "}
              </span>
            ))}
            <span className="text-u-ink">UniVerse puts it all on one page.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
