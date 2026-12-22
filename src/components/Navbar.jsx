import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import ModeSwitch from "./ModeSwitch";
import { resumeUrl, resumeFileName } from "../lib/assets";

const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { pathname } = useLocation();
  const onHome = pathname === "/";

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
      <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-xl">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <nav
          className="page-width flex h-16 items-center justify-between gap-2 min-[701px]:h-[74px]"
          aria-label="Primary"
        >
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2 whitespace-nowrap text-xs font-bold tracking-tight sm:gap-3.5 sm:text-[15px]"
            aria-label="Om Nagpure, home"
            onClick={() => setOpen(false)}
          >
            <span aria-hidden="true" className="grid h-9 w-13 place-items-center rounded-[10px] border border-line bg-surface font-mono text-xs sm:h-11 sm:w-22 sm:text-[17px]">
              &lt;ON /&gt;
            </span>
            <span className="max-[380px]:hidden">Om Nagpure</span>
          </Link>

          <ul className="hidden items-center gap-4 text-sm font-medium lg:flex min-[1100px]:text-[15px] xl:gap-[23px]">
            {navLinks.map((l) => (
              <li key={l.id}>
                <NavA
                  {...l}
                  className="block py-2 text-muted transition-colors hover:text-fg aria-current:text-fg"
                />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            {resumeUrl && (
              <a
                href={resumeUrl}
                download={resumeFileName}
                className="btn btn-primary !hidden !py-2.5 md:!inline-flex"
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
              className="absolute inset-x-0 top-full overflow-hidden border-y border-line bg-bg lg:hidden"
            >
              <ul className="page-width flex max-h-[calc(100dvh-74px)] flex-col gap-1 overflow-y-auto py-4">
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
