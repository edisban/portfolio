import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navLinks, profile } from "../data/profile";
import { projects } from "../data/projects";
import { EVENTS, emit } from "../lib/events";
import { EASE } from "../lib/motion";
import { lockScroll } from "../lib/scrollLock";
import { ArrowIcon, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MoonIcon, SearchIcon } from "./Icons";

function scrollToId(id) {
  const target = id === "top" ? document.body : document.getElementById(id);
  if (!target) return;
  if (id === "top") window.scrollTo({ top: 0 });
  else target.scrollIntoView({ block: "start" });
  history.replaceState(null, "", id === "top" ? " " : `#${id}`);
}

function buildCommands(notify) {
  return [
    { group: "Go to", label: "Top", hint: "Home", run: () => scrollToId("top") },
    // Sections in page order; the featured project sits right after About.
    ...navLinks.flatMap((link) => {
      const command = { group: "Go to", label: link.label, hint: "Section", run: () => scrollToId(link.id) };
      return link.id === "about"
        ? [command, { group: "Go to", label: "Featured: Tameio", hint: "Section", run: () => scrollToId("featured") }]
        : [command];
    }),
    ...projects.map((project) => ({
      group: "Projects",
      label: project.name,
      hint: project.tagline,
      dot: project.accent,
      keywords: `${project.stack.join(" ")} ${project.tags.join(" ")}`,
      run: () => {
        scrollToId("projects");
        emit(EVENTS.openProject, project.id);
      },
    })),
    {
      group: "Actions",
      label: "Copy email address",
      hint: profile.email,
      icon: CopyIcon,
      run: async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          notify("Email copied");
        } catch {
          window.location.href = `mailto:${profile.email}`;
        }
      },
    },
    { group: "Actions", label: "Switch theme", hint: "Light or dark", icon: MoonIcon, keywords: "dark light mode", run: () => emit(EVENTS.toggleTheme) },
    { group: "Actions", label: "Open CV", hint: "PDF", icon: ArrowIcon, keywords: "resume", run: () => window.open(profile.cv, "_blank", "noopener") },
    { group: "Links", label: "GitHub", hint: "github.com/edisban", icon: GitHubIcon, run: () => window.open(profile.github, "_blank", "noopener") },
    { group: "Links", label: "LinkedIn", hint: "Profile", icon: LinkedInIcon, run: () => window.open(profile.linkedin, "_blank", "noopener") },
  ];
}

// Every word typed must appear somewhere in the command's text.
function matches(command, query) {
  const haystack = `${command.label} ${command.hint ?? ""} ${command.group} ${command.keywords ?? ""}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function Palette({ onClose, notify }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const commands = useMemo(() => buildCommands(notify), [notify]);
  const results = commands.filter((command) => matches(command, query));
  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));

  useEffect(() => {
    const previousFocus = document.activeElement;
    const unlock = lockScroll();
    inputRef.current?.focus();
    return () => {
      unlock();
      // A case study opened from here keeps focus; otherwise return it.
      if (!document.querySelector(".dialog-backdrop")) {
        previousFocus?.focus?.({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const run = (command) => {
    onClose();
    // Let the palette leave first so scrolling and dialogs act on the page.
    requestAnimationFrame(() => command.run());
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((activeIndex + 1) % Math.max(results.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((activeIndex - 1 + results.length) % Math.max(results.length, 1));
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      run(results[activeIndex]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "Tab") {
      // Focus stays in the search box; arrows move through the results.
      event.preventDefault();
    }
  };

  let lastGroup = null;

  return (
    <motion.div
      className="cmdk-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="cmdk"
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        initial={{ opacity: 0, y: -14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.26, ease: EASE }}
      >
        <div className="cmdk-search">
          <SearchIcon size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search sections, projects, actions…"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={results[activeIndex] ? `cmdk-item-${activeIndex}` : undefined}
            aria-autocomplete="list"
            spellCheck="false"
          />
          <kbd>Esc</kbd>
        </div>

        <ul className="cmdk-list" id="cmdk-list" role="listbox" ref={listRef}>
          {results.length === 0 && <li className="cmdk-empty">No results for “{query}”</li>}
          {results.map((command, i) => {
            const showGroup = command.group !== lastGroup;
            lastGroup = command.group;
            const Icon = command.icon;
            return (
              <li key={`${command.group}-${command.label}`} role="presentation">
                {showGroup && <div className="cmdk-group" role="presentation">{command.group}</div>}
                <div
                  id={`cmdk-item-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={i === activeIndex}
                  className={`cmdk-item ${i === activeIndex ? "is-active" : ""}`}
                  onMouseMove={() => i !== activeIndex && setActive(i)}
                  onClick={() => run(command)}
                >
                  {i === activeIndex && (
                    <motion.span
                      layoutId="cmdk-highlight"
                      className="cmdk-highlight"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  <span className="cmdk-icon" aria-hidden="true">
                    {command.dot ? (
                      <span className="cmdk-dot" style={{ background: command.dot }} />
                    ) : Icon ? (
                      <Icon size={16} />
                    ) : (
                      <span className="cmdk-hash">#</span>
                    )}
                  </span>
                  <span className="cmdk-label">{command.label}</span>
                  <span className="cmdk-hint">{command.hint}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <footer className="cmdk-footer" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </footer>
      </motion.div>
    </motion.div>
  );
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const notify = useMemo(
    () => (message) => {
      setToast(message);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 1800);
    },
    []
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(EVENTS.openPalette, onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(EVENTS.openPalette, onOpen);
      clearTimeout(toastTimer.current);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {open && <Palette onClose={() => setOpen(false)} notify={notify} />}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <CheckIcon size={16} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
