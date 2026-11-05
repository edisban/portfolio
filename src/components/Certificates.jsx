import { certificates } from "../data/profile";
import { ArrowIcon } from "./Icons";
import { setSpotlight } from "../lib/motion";
import { Reveal, SectionHeading } from "./Motion";

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="container">
        <SectionHeading index="05" kicker="Certificates" title="Always learning." />

        <div className="certificates">
          {certificates.map((certificate, i) => (
            <Reveal key={certificate.title} delay={i * 0.1}>
              <a
                className="certificate spotlight"
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                onPointerMove={setSpotlight}
              >
                <span className="certificate-label">Certificate</span>
                <span className="certificate-title">{certificate.title}</span>
                <span className="certificate-arrow">
                  <ArrowIcon size={20} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
