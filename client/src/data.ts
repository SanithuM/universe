export type Course = {
  code: string;
  name: string;
  tone: "blue" | "green" | "amber" | "rose" | "violet";
};

export const courses: Course[] = [
  { code: "MATH 201", name: "Calculus II", tone: "blue" },
  { code: "PHYS 110", name: "Mechanics", tone: "green" },
  { code: "CS 220", name: "Data Structures", tone: "violet" },
  { code: "HIST 140", name: "Modern Europe", tone: "amber" },
];

export const toneClass: Record<Course["tone"], string> = {
  blue: "bg-tag-blue text-tag-blue-ink",
  green: "bg-tag-green text-tag-green-ink",
  amber: "bg-tag-amber text-tag-amber-ink",
  rose: "bg-tag-rose text-tag-rose-ink",
  violet: "bg-tag-violet text-tag-violet-ink",
};

/** Illustrative priority score: blends grade impact with urgency, 0–100. */
export function priorityScore(weight: number, daysLeft: number) {
  const impact = Math.min(weight, 40) / 40;
  const urgency = 6 / (daysLeft + 6);
  return Math.round(100 * (0.55 * impact + 0.45 * urgency));
}
