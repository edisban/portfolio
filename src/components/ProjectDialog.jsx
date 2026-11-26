import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import ArchDiagram from "./ArchDiagram";
import { ArrowIcon, CloseIcon, GitHubIcon } from "./Icons";
import LanguageBar from "./LanguageBar";
import { screenshotSrc } from "../lib/screenshots";
import { lockScroll } from "../lib/scrollLock";
import { EASE } from "../lib/motion";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectDialog({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const unlock = lockScroll();
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = panelRef.current.querySelectorAll(FOCUSABLE);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      unlock();
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div
      className="dialog-backdrop"
      style={{ "--p": project.accent }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.98 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <button
          ref={closeRef}
          type="button"
          className="icon-btn dialog-close"
          onClick={onClose}
          aria-label="Close case study"
        >
          <CloseIcon />
        </button>

        <header className="dialog-header">
          <p className="project-tags">{project.tags.join(" · ")}</p>
          <h3 id="dialog-title">{project.name}</h3>
          <p className="project-tagline">{project.tagline}</p>
          <p className="dialog-summary">{project.summary}</p>
        </header>

        <div className="dialog-diagram">
          <ArchDiagram arch={project.arch} name={project.name} delay={0.2} />
        </div>

        {project.screenshots && (
          <ul className="dialog-shots">
            {project.screenshots.map((shot) => (
              <li key={shot.key}>
                <a href={screenshotSrc[shot.key]} target="_blank" rel="noopener noreferrer">
                  <img src={screenshotSrc[shot.key]} alt={shot.alt} loading="lazy" width="1440" height="900" />
                  <span>{shot.label}</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="dialog-columns">
          <div>
            <h4>What it does</h4>
            <ul className="tick-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Engineering decisions</h4>
            <ul className="tick-list">
              {project.engineering.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="dialog-quality">
          <h4>Quality and delivery</h4>
          <p>{project.quality}</p>
        </div>

        <LanguageBar languages={project.languages} />

        <footer className="dialog-actions">
          <a className="btn btn-primary" href={project.repo} target="_blank" rel="noopener noreferrer">
            <GitHubIcon size={16} />
            View source
          </a>
          {project.demo && (
            <a className="btn btn-ghost" href={project.demo} target="_blank" rel="noopener noreferrer">
              Watch demo
              <ArrowIcon size={16} />
            </a>
          )}
        </footer>
      </motion.div>
    </motion.div>
  );
}
