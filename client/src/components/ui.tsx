import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode, MouseEventHandler } from "react";
import { brand, UniverseIcon } from "../brand/UniverseLogo";

export const SIGN_IN = "?v=3&page=signin";
export const SIGN_UP = "?v=3&page=signup";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Fades content up once as it enters the viewport. */
export function Reveal({
                           children,
                           delay = 0,
                           y = 18,
                           className = "",
                           ...rest
                       }: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<"div">) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease, delay }}
            className={className}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

export const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
};
export const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

export function Eyebrow({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "light" }) {
    return (
        <p
            className={`font-manrope text-[13px] font-bold uppercase tracking-[0.14em] ${tone === "light" ? "text-u-lavender" : "text-u-brand"}`}
        >
            {children}
        </p>
    );
}

export function Button({
                           children,
                           href,
                           onClick,
                           type = "button",
                           variant = "primary",
                           className = "",
                       }: {
    children: ReactNode;
    href?: string;
    onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
    type?: "button" | "submit" | "reset";
    variant?: "primary" | "secondary" | "light";
    className?: string;
}) {
    const styles = {
        primary: "bg-u-ink text-white hover:bg-u-brand",
        secondary: "bg-white text-u-ink ring-1 ring-u-rule hover:ring-u-ink/30",
        light: "bg-white text-u-ink hover:bg-u-lavender",
    }[variant];

    const cls = `group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 font-manrope text-[15px] font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-u-brand ${styles} ${className}`;

    if (onClick && !href) {
        return (
            <motion.button
                type={type}
                onClick={onClick}
                whileTap={{ scale: 0.97 }}
                className={cls}
            >
                {children}
            </motion.button>
        );
    }

    return (
        <motion.a
            href={href ?? "#"}
            onClick={onClick}
            whileTap={{ scale: 0.97 }}
            className={cls}
        >
            {children}
        </motion.a>
    );
}

export function Mark({ className = "" }: { className?: string }) {
    return <UniverseIcon className={className} bg={brand.blue} />;
}

export function Logo({ light = false, href = "#top" }: { light?: boolean; href?: string }) {
    return (
        <a href={href} className="flex items-center gap-2" aria-label="UniVerse home">
            <Mark className="size-7" />
            <span className={`font-manrope text-[18px] font-extrabold tracking-[-0.02em] ${light ? "text-white" : "text-u-ink"}`}>
        UniVerse
      </span>
        </a>
    );
}

export const courseColors = {
    "MATH 201": { dot: "bg-u-ink", chip: "bg-[#e6e7f0] text-u-ink" },
    "CS 220": { dot: "bg-u-brand", chip: "bg-u-brand-soft text-u-brand" },
    "PHYS 110": { dot: "bg-u-coral", chip: "bg-u-coral-soft text-[#a83a1c]" },
    "HIST 140": { dot: "bg-[#a3a6c4]", chip: "bg-u-sunk text-u-ink-2" },
} as const;
export type CourseCode = keyof typeof courseColors;

export function CourseChip({ code }: { code: CourseCode }) {
    return (
        <span className={`inline-flex h-[22px] shrink-0 items-center rounded-md px-1.5 text-[11px] font-semibold ${courseColors[code].chip}`}>
      {code}
    </span>
    );
}

export function Avatar({ name, tone }: { name: string; tone: string }) {
    return (
        <span
            title={name}
            className={`inline-flex size-6 items-center justify-center rounded-full text-[10px] font-bold text-white ring-2 ring-white ${tone}`}
        >
      {name[0]}
    </span>
    );
}
