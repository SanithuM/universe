import { motion } from "framer-motion";
import { AtSign, Bell, Lock, MessageSquare, UserPlus } from "lucide-react";
import { Avatar, Eyebrow, Reveal, ease } from "./ui";

const points = [
  { icon: Lock, title: "Private or shared", body: "Keep pages to yourself or open a space to your group." },
  { icon: UserPlus, title: "Assign the work", body: "Every task has an owner and a due date everyone can see." },
  { icon: MessageSquare, title: "Discuss in context", body: "Comment right on the task or paragraph in question." },
  { icon: Bell, title: "Never miss a hand-off", body: "Get an email when a teammate assigns you something." },
];

export default function Groups() {
  return (
    <section id="groups" className="bg-u-brand-deep text-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Reveal>
            <Eyebrow tone="light">Group workspaces</Eyebrow>
            <h2 className="mt-4 font-manrope text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[52px]">
              Group projects, minus the group-chat chaos.
            </h2>
          </Reveal>
          <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={0.06 * i}>
                <dt className="flex items-center gap-2.5 font-manrope text-[16px] font-bold">
                  <p.icon size={17} className="text-u-lavender" />
                  {p.title}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-white/70">{p.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal y={28} className="relative">
          <div className="overflow-hidden rounded-2xl bg-white font-inter text-u-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
            <div className="flex items-center justify-between border-b border-u-rule px-5 py-3">
              <span className="text-[12px] text-u-mute">
                BST project team <span className="mx-1">/</span>
                <span className="font-medium text-u-ink">Project proposal</span>
              </span>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  <Avatar name="Maya" tone="bg-u-brand" />
                  <Avatar name="Jonah" tone="bg-u-ink" />
                  <Avatar name="Priya" tone="bg-u-mute" />
                </div>
                <span className="rounded-md bg-u-sunk px-2 py-1 text-[11.5px] font-semibold">Share</span>
              </div>
            </div>
            <div className="grid sm:grid-cols-[1fr_200px]">
              <div className="p-6 sm:p-8">
                <h3 className="font-manrope text-[26px] font-extrabold tracking-[-0.02em]">Project proposal</h3>
                <p className="mt-1 text-[12.5px] text-u-mute">Due Nov 3 · CS 220</p>
                <p className="mt-6 text-[14px] leading-[1.7] text-u-ink-2">
                  We’ll build a self-balancing BST and benchmark it against a plain BST on{" "}
                  <span className="rounded bg-u-brand-soft px-0.5 underline decoration-u-brand decoration-2 underline-offset-2">
                    sorted and random inputs
                  </span>
                  .
                </p>
                <p className="mt-6 font-manrope text-[15px] font-bold">Who’s doing what</p>
                <ul className="mt-3 space-y-2 text-[13.5px]">
                  {[
                    ["Insert, delete and rotations", "Jonah", "bg-u-ink"],
                    ["Benchmarks and unit tests", "Priya", "bg-u-mute"],
                    ["Write-up and slides", "Maya", "bg-u-brand"],
                  ].map(([t, who, tone]) => (
                    <li key={t} className="flex items-center gap-3 rounded-lg bg-[#fafafc] px-3 py-2 ring-1 ring-u-rule">
                      <span className="size-[15px] rounded-full border-[1.5px] border-[#c4c6d6]" />
                      <span className="flex-1">{t}</span>
                      <span className="inline-flex items-center gap-0.5 text-[12px] text-u-mute">
                        <AtSign size={11} />
                        {who}
                      </span>
                      <Avatar name={who} tone={tone} />
                    </li>
                  ))}
                </ul>
              </div>
              <aside className="hidden border-l border-u-rule bg-[#fafafc] p-4 sm:block">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-u-mute">Comments</p>
                <div className="mt-3 rounded-lg bg-white p-3 text-[12.5px] ring-1 ring-u-rule">
                  <div className="flex items-center gap-2">
                    <Avatar name="Priya" tone="bg-u-mute" />
                    <span className="font-semibold">Priya</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-u-ink-2">Should we add reverse-sorted inputs too?</p>
                </div>
                <div className="mt-2 rounded-lg bg-white p-3 text-[12.5px] ring-1 ring-u-rule">
                  <div className="flex items-center gap-2">
                    <Avatar name="Jonah" tone="bg-u-ink" />
                    <span className="font-semibold">Jonah</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-u-ink-2">Yes, that’s the worst case. Adding it.</p>
                </div>
              </aside>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease, delay: 0.6 }}
            className="absolute -bottom-8 left-4 flex w-[280px] items-start gap-3 rounded-xl bg-white p-4 font-inter text-u-ink shadow-[0_20px_40px_-16px_rgb(0_0_0/0.5)] sm:-left-8"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-u-brand-soft text-u-brand">
              <Bell size={15} />
            </span>
            <div className="text-[12.5px] leading-snug">
              <p>
                <span className="font-semibold">Priya</span> assigned you <span className="font-semibold">Write-up and slides</span>
              </p>
              <p className="mt-1 text-u-mute">Due Nov 3 · also sent to your email</p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
