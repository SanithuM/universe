import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo, ease } from "./ui";

const links = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Semester", href: "#semester" },
  { label: "Groups", href: "#groups" },
  { label: "FAQ", href: "#faq" },
];

export default function Nav() {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 16));

  return (
      <header className="fixed inset-x-0 top-0 z-50">
        <div
            className={`border-b transition-[background-color,border-color,box-shadow] duration-300 ${
                scrolled || open
                    ? "border-u-rule bg-u-canvas/92 shadow-[0_1px_0_rgb(0_0_0/0.02)] backdrop-blur-md"
                    : "border-transparent bg-transparent"
            }`}
        >
          <nav
              className={`mx-auto flex max-w-310 items-center justify-between px-5 transition-[height] duration-300 sm:px-8 ${
                  scrolled ? "h-16" : "h-20"
              }`}
              aria-label="Main"
          >
            <Logo />
            <ul className="hidden items-center gap-1 lg:flex">
              {links.map((l) => (
                  <li key={l.href}>
                    <a
                        href={l.href}
                        className="rounded-full px-4 py-2 text-[15px] font-medium text-u-ink-2 transition-colors duration-200 hover:bg-u-sunk hover:text-u-ink"
                    >
                      {l.label}
                    </a>
                  </li>
              ))}
            </ul>
            <div className="hidden items-center gap-2 lg:flex">
              <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="px-4 py-2 text-[15px] font-medium text-u-ink-2 transition-colors hover:text-u-ink"
              >
                Sign in
              </button>
              <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/register")}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-u-ink px-5 font-manrope text-[14px] font-bold text-white transition-colors duration-200 hover:bg-u-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-u-brand"
              >
                Get started
              </motion.button>
            </div>
            <button
                type="button"
                className="flex size-10 items-center justify-center rounded-full text-u-ink hover:bg-u-sunk lg:hidden"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>
          <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="overflow-hidden lg:hidden"
                >
                  <ul className="flex flex-col px-5 pb-6 sm:px-8">
                    {links.map((l) => (
                        <li key={l.href}>
                          <a
                              href={l.href}
                              onClick={() => setOpen(false)}
                              className="block border-b border-u-rule py-4 font-manrope text-lg font-semibold"
                          >
                            {l.label}
                          </a>
                        </li>
                    ))}
                    <li className="mt-5 flex gap-3">
                      <Link
                          to="/login"
                          onClick={() => setOpen(false)}
                          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-white px-6 font-manrope text-[15px] font-bold text-u-ink ring-1 ring-u-rule transition-colors duration-200 hover:ring-u-ink/30"
                      >
                        Sign in
                      </Link>
                      <Link
                          to="/register"
                          onClick={() => setOpen(false)}
                          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-u-ink px-6 font-manrope text-[15px] font-bold text-white transition-colors duration-200 hover:bg-u-brand"
                      >
                        Get started
                      </Link>
                    </li>
                  </ul>
                </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
  );
}