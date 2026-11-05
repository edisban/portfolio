import { bio, stats } from "../data/profile";
import { Counter, Reveal, ScrollText, SectionHeading } from "./Motion";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading index="01" kicker="About" title="Engineer the whole path." />
        <ScrollText className="about-text" text={bio} />

        <div className="stats">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} className="stat" delay={i * 0.09}>
              <strong>
                <Counter value={stat.value} suffix={stat.suffix} />
              </strong>
              <span>{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
