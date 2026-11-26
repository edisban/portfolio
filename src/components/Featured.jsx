import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { extraction, projects } from "../data/projects";
import { EVENTS, emit } from "../lib/events";
import { EASE } from "../lib/motion";
import { screenshotSrc } from "../lib/screenshots";
import ExtractionChart from "./ExtractionChart";
import { ArrowIcon, GitHubIcon } from "./Icons";
import { Reveal, SectionHeading } from "./Motion";

const tameio = projects.find((p) => p.id === "tameio");
const SLIDE_SECONDS = 5;

const POINTS = [
  {
    title: "Modular monolith",
    text: "Six modules with their own tables; a test fails the build if one reaches into another.",
  },
  {
    title: "Events that are never lost",
    text: "An outbox hands work to RabbitMQ after commit, with retries and a dead-letter queue.",
  },
  {
    title: "A real ledger",
    text: "Every movement is a balanced double-entry journal entry, enforced by the database.",
  },
  {
    title: "People decide credit",
    text: "An analyst recommends and a different manager decides, within their approval limit.",
  },
];

// Screenshots advance on their own until the visitor takes over, pausing on
// hover and while the viewer is off screen.
function ScreenshotViewer() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [manual, setManual] = useState(false);
  const [hovered, setHovered] = useState(false);
  const shots = tameio.screenshots;
  const playing = inView && !manual && !hovered && !reduced;

  const select = (i) => {
    setManual(true);
    setIndex(i);
  };

  const onKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + shots.length) % shots.length;
    select(next);
    ref.current.querySelector(`[data-tab="${next}"]`)?.focus();
  };

  return (
    <div
      className="viewer"
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="viewer-bar">
        <span className="viewer-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="viewer-url">localhost:5180 · demo data</span>
      </div>

      <div className="viewer-screen" role="tabpanel" id="viewer-panel" aria-labelledby={`viewer-tab-${index}`}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={shots[index].key}
            src={screenshotSrc[shots[index].key]}
            alt={shots[index].alt}
            width="1440"
            height="900"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </AnimatePresence>
      </div>

      <div className="viewer-tabs" role="tablist" aria-label="Tameio screens" onKeyDown={onKeyDown}>
        {shots.map((shot, i) => (
          <button
            key={shot.key}
            id={`viewer-tab-${i}`}
            data-tab={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls="viewer-panel"
            tabIndex={i === index ? 0 : -1}
            className={i === index ? "is-active" : ""}
            onClick={() => select(i)}
          >
            {shot.label}
            {i === index && (
              <motion.span
                key={`${index}-${playing}`}
                className="viewer-progress"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: playing ? 1 : 0 }}
                transition={{ duration: playing ? SLIDE_SECONDS : 0.2, ease: "linear" }}
                onAnimationComplete={() => {
                  if (playing) setIndex((current) => (current + 1) % shots.length);
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Featured() {
  return (
    <section id="featured" className="section featured" style={{ "--p": tameio.accent }}>
      <div className="container">
        <SectionHeading
          index="02"
          kicker="Featured project"
          title="Tameio, a bank with its books built in."
          lead={tameio.summary}
        />

        <div className="featured-grid">
          <Reveal>
            <ScreenshotViewer />
          </Reveal>

          <div className="featured-side">
            <ul className="featured-points">
              {POINTS.map((point, i) => (
                <Reveal key={point.title} delay={0.08 * i} y={18}>
                  <li>
                    <h3>{point.title}</h3>
                    <p>{point.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal className="featured-actions" delay={0.3} y={14}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  document.getElementById("projects")?.scrollIntoView({ block: "start" });
                  emit(EVENTS.openProject, tameio.id);
                }}
              >
                Case study
                <ArrowIcon size={16} />
              </button>
              <a className="btn btn-ghost" href={tameio.repo} target="_blank" rel="noopener noreferrer">
                <GitHubIcon size={16} />
                Source
              </a>
            </Reveal>
          </div>
        </div>

        <div className="experiment">
          <Reveal className="experiment-copy" y={18}>
            <p className="experiment-kicker">Machine learning experiment</p>
            <h3>Rules or an LLM for reading receipts?</h3>
            <p>
              The same {extraction.receipts} receipts were read three ways: rules, a small LLM with a prompt, and the
              same model fine-tuned with LoRA on a free Colab GPU. Fine-tuning taught the model the format, but it
              still got categories and net amounts wrong too often.
            </p>
            <p className="experiment-verdict">
              <strong>The app ships the rules:</strong> all six fields right most often, and about a thousand times
              faster, on a CPU.
            </p>
            <a className="text-link" href={extraction.modelCard} target="_blank" rel="noopener noreferrer">
              Read the model card
              <ArrowIcon size={14} />
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <ExtractionChart />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
