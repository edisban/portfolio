import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { education } from "../data/profile";
import { Reveal, SectionHeading } from "./Motion";

export default function Education() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.55"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading index="05" kicker="Education" title="Grounded in the fundamentals." />

        <div className="education-grid">
          <div className="timeline" ref={timelineRef}>
            <motion.span className="timeline-line" style={{ scaleY: lineScale }} aria-hidden="true" />

            <Reveal className="timeline-item">
              <h3>{education.degree}</h3>
              <p className="timeline-school">
                {education.school}, {education.city}
              </p>
              <p className="timeline-local" lang="el">
                {education.localName}
              </p>
            </Reveal>

            {education.entries.map((entry, i) => (
              <Reveal key={entry.title} className="timeline-item" delay={0.08 * (i + 1)}>
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="languages" delay={0.15}>
            <h3>Languages</h3>
            <dl>
              {education.languages.map((language) => (
                <div key={language.name}>
                  <dt>{language.name}</dt>
                  <dd>{language.level}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
