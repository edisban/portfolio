import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { navLinks, profile } from "../data/profile";
import { CloseIcon, MoonIcon, SearchIcon, SunIcon } from "./Icons";
import { EVENTS, emit } from "../lib/events";
import { EASE } from "../lib/motion";

const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function storeTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Private windows can block storage; the theme still applies for this visit.
  }
}

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));

    const home = document.getElementById("top");
    const homeObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive("");
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    if (home) homeObserver.observe(home);

    return () => {
      observer.disconnect();
      homeObserver.disconnect();
    };
  }, []);

  return active;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(currentTheme);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();
  const themeButtonRef = useRef(null);
  const toggleRef = useRef(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  // The new theme grows out of the toggle as a circle where the browser can do it.
  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    const apply = () => {
      flushSync(() => setTheme(next));
      document.documentElement.setAttribute("data-theme", next);
      storeTheme(next);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) {
      apply();
      return;
    }

    const rect = themeButtonRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 650,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
  };

  // The command palette can switch the theme too; it always uses the latest toggle.
  useEffect(() => {
    toggleRef.current = toggleTheme;
  });

  useEffect(() => {
    const onToggle = () => toggleRef.current?.();
    window.addEventListener(EVENTS.toggleTheme, onToggle);
    return () => window.removeEventListener(EVENTS.toggleTheme, onToggle);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <motion.nav
        className="nav container"
        aria-label="Main"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <a className="brand" href="#top" aria-label="Edis Bantak, back to top">
          <img src="/eb.svg?v=2" alt="" width="30" height="30" />
          <span>{profile.name}</span>
        </a>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "is-active" : ""}
              aria-current={active === link.id ? "true" : undefined}
            >
              {active === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="nav-text">{link.label}</span>
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="cmdk-trigger"
            onClick={() => emit(EVENTS.openPalette)}
            aria-label="Open command menu"
            aria-keyshortcuts={IS_MAC ? "Meta+K" : "Control+K"}
          >
            <SearchIcon size={16} />
            <kbd>{IS_MAC ? "⌘" : "Ctrl"} K</kbd>
          </button>

          <button
            ref={themeButtonRef}
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                className="icon-swap"
                initial={{ rotate: -80, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 80, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.22 }}
              >
                {theme === "light" ? <MoonIcon /> : <SunIcon />}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            className="btn btn-primary btn-sm nav-cv"
            href={profile.cv}
            target="_blank"
            rel="noopener noreferrer"
          >
            View CV
          </a>

          <button
            type="button"
            className="icon-btn nav-burger"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (
              <CloseIcon />
            ) : (
              <span className="burger-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            )}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="mobile-menu-inner">
              {[...navLinks, { id: "cv", label: "View CV", href: profile.cv }].map((link, i) => (
                <motion.a
                  key={link.id}
                  href={link.href ?? `#${link.id}`}
                  target={link.href ? "_blank" : undefined}
                  rel={link.href ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.04 * i, ease: EASE }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
