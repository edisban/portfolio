import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data/profile";
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { Magnetic, Reveal, SectionHeading } from "./Motion";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "done" : "copy"}
          className="icon-swap"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading index="07" kicker="Contact" title="Let's build something." />

        <Reveal className="contact-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <CopyEmail />
        </Reveal>

        <Reveal className="contact-row" delay={0.1} y={16}>
          <span className="contact-location">{profile.location}</span>
          <div className="contact-links">
            <Magnetic>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon size={16} />
                GitHub
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon size={16} />
                LinkedIn
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
