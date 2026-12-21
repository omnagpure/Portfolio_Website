import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import ModeSwitch from "./ModeSwitch";
import { resumeUrl, resumeFileName } from "../lib/assets";

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const els = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = onHome ? active : "";
  const href = (id) => (onHome ? `#${id}` : `/#${id}`);
  const NavA = ({ id, label, className, onClick }) =>
    onHome ? (
      <a
        href={href(id)}
        className={className}
        onClick={onClick}
        aria-current={current === id ? "true" : undefined}
      >
        {label}
      </a>
    ) : (
      <Link to={href(id)} className={className} onClick={onClick}>
        {label}
      </Link>
    );

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg/85 backdrop-blur-md lg:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "bg-bg/75 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : ""
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent transition-opacity duration-300 ${
            scrolled || open ? "opacity-100" : "opacity-0"
          }`}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <nav
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
          aria-label="Primary"
        >
          <Link
            to="/"
            className="group font-display text-xl font-bold tracking-tight"
            aria-label="Om Nagpure, home"
            onClick={() => setOpen(false)}
          >
            Om <span className="text-gradient max-[380px]:hidden">Nagpure</span>
          </Link>

          <ul className="hidden items-center gap-0.5 rounded-full border border-line bg-surface/70 p-1 shadow-sm backdrop-blur lg:flex">
            {navLinks.map((l) => (
              <li key={l.id} className="relative">
                {current === l.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="fill-gradient absolute inset-0 rounded-full shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                <NavA
                  {...l}
                  className={`relative block rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors xl:px-4 ${
                    current === l.id
                      ? "text-[var(--fill-text)]"
                      : "text-muted hover:text-fg"
                  }`}
                />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            {resumeUrl && (
              <a
                href={resumeUrl}
                download={resumeFileName}
                className="btn btn-primary !hidden !rounded-full !py-2 text-sm md:!inline-flex"
              >
                <Download size={16} /> Resume
              </a>
            )}
            <ModeSwitch closeMenu={() => setOpen(false)} />
            <ThemeToggle />
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              key="menu"
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-line bg-bg lg:hidden"
            >
              <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <NavA
                      {...l}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-3 text-base font-medium text-fg hover:bg-surface-2"
                    />
                  </li>
                ))}
                {resumeUrl && (
                  <li className="pt-2">
                    <a
                      href={resumeUrl}
                      download={resumeFileName}
                      className="btn btn-primary w-full justify-center"
                    >
                      <Download size={16} /> Download Resume
                    </a>
                  </li>
                )}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
