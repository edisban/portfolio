import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { projectFilters, projects } from "../data/projects";
import ArchDiagram from "./ArchDiagram";
import { ArrowIcon, GitHubIcon } from "./Icons";
import LanguageBar from "./LanguageBar";
import { EASE, setSpotlight, useMediaQuery } from "../lib/motion";
import { SectionHeading } from "./Motion";
import ProjectDialog from "./ProjectDialog";
import { EVENTS } from "../lib/events";

function ProjectCard({ project, index, total, progress, stacked, onOpen }) {
  // As later cards slide over this one it recedes, which sells the stack.
  const finalScale = 1 - (total - index - 1) * 0.028;
  const scale = useTransform(progress, [index / total, 1], [1, finalScale]);

  return (
    <div
      className="project-slot"
      style={stacked ? { top: `${88 + index * 14}px` } : undefined}
    >
      <motion.article
        className="project-card spotlight"
        style={{ "--p": project.accent, scale: stacked ? scale : 1 }}
        onPointerMove={setSpotlight}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="project-copy">
          <div className="project-meta">
            <span className="project-index">0{index + 1}</span>
            <span className="project-tags">{project.tags.join(" · ")}</span>
          </div>
          <h3>{project.name}</h3>
          <p className="project-tagline">{project.tagline}</p>
          <p className="project-summary">{project.summary}</p>

          <dl className="project-facts">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="project-actions">
            <button type="button" className="btn btn-primary" onClick={onOpen}>
              Case study
              <ArrowIcon size={16} />
            </button>
            <a className="btn btn-ghost" href={project.repo} target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={16} />
              Source
            </a>
          </div>
        </div>

        <div className="project-visual">
          <div className="project-visual-label">System overview</div>
          <ArchDiagram arch={project.arch} name={project.name} delay={0.15} />
          <ul className="stack-list">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <LanguageBar languages={project.languages} />
        </div>
      </motion.article>
    </div>
  );
}

function ProjectList({ items, onOpen }) {
  const listRef = useRef(null);
  const stacked = useMediaQuery("(min-width: 1000px) and (min-height: 700px)");
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="project-list" ref={listRef}>
      {items.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={i}
          total={items.length}
          progress={scrollYProgress}
          stacked={stacked}
          onOpen={() => onOpen(project)}
        />
      ))}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  // The command palette and the featured section open case studies by id.
  useEffect(() => {
    const onOpen = (event) => {
      const project = projects.find((p) => p.id === event.detail);
      if (project) setSelected(project);
    };
    window.addEventListener(EVENTS.openProject, onOpen);
    return () => window.removeEventListener(EVENTS.openProject, onOpen);
  }, []);

  const items =
    filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          index="03"
          kicker="Selected work"
          title="Systems I've designed and shipped."
          lead="Six full-stack applications, each with its own architecture, tests and pipeline. Open a case study for the engineering decisions."
        />

        <div className="filters" role="group" aria-label="Filter projects by technology">
          {projectFilters.map((name) => (
            <button
              key={name}
              type="button"
              className={`filter ${filter === name ? "is-active" : ""}`}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {filter === name && (
                <motion.span
                  layoutId="filter-pill"
                  className="filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="filter-text">{name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <ProjectList items={items} onOpen={setSelected} />
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectDialog project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
