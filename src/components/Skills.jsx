import { useState } from "react";
import { motion } from "motion/react";
import { projects } from "../data/projects";
import { foundations, skillGroups } from "../data/skills";
import { EASE } from "../lib/motion";
import { Reveal, SectionHeading } from "./Motion";

function SkillRow({ skill, activeProject, delay }) {
  const dimmed = activeProject && !skill.used.includes(activeProject);
  const usedIn = projects.filter((p) => skill.used.includes(p.id)).map((p) => p.name);

  return (
    <li className={`skill-row ${dimmed ? "is-dimmed" : ""}`}>
      <span className="skill-name">{skill.name}</span>
      <span className="sr-only">Used in {usedIn.join(", ")}</span>
      <span className="skill-dots" aria-hidden="true">
        {projects.map((project, i) => {
          const used = skill.used.includes(project.id);
          return (
            <motion.span
              key={project.id}
              className={`skill-dot ${used ? "is-used" : ""} ${
                activeProject === project.id ? "is-active" : ""
              }`}
              style={{ "--p": project.accent }}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 420, damping: 20, delay: delay + i * 0.035 }}
            />
          );
        })}
      </span>
    </li>
  );
}

export default function Skills() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          index="03"
          kicker="Skills"
          title="A stack proven in real code."
          lead="Every skill below maps to the projects that use it. Select a project to see its stack."
        />

        <Reveal className="legend" y={14}>
          {projects.map((project) => {
            const active = activeProject === project.id;
            return (
              <button
                key={project.id}
                type="button"
                className={`legend-item ${active ? "is-active" : ""}`}
                style={{ "--p": project.accent }}
                aria-pressed={active}
                onClick={() => setActiveProject(active ? null : project.id)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveProject(project.id);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setActiveProject(null);
                }}
              >
                <span className="legend-dot" aria-hidden="true" />
                {project.name}
              </button>
            );
          })}
        </Reveal>

        <div className="skill-groups">
          {skillGroups.map((group, g) => (
            <motion.div
              key={group.title}
              className="skill-group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, delay: (g % 2) * 0.1, ease: EASE }}
            >
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map((skill, i) => (
                  <SkillRow
                    key={skill.name}
                    skill={skill}
                    activeProject={activeProject}
                    delay={0.15 + i * 0.05}
                  />
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <Reveal className="foundations" y={14}>
          <span>Foundations</span>
          <ul>
            {foundations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
