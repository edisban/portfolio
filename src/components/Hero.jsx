import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { heroPhrases, profile } from "../data/profile";
import portrait from "../images/portrait.webp";
import { ArrowIcon, DownIcon } from "./Icons";
import { EASE } from "../lib/motion";
import { Magnetic } from "./Motion";
import NetworkCanvas from "./NetworkCanvas";

function AnimatedName({ text }) {
  return (
    <h1 className="hero-name" aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span className="hero-word" key={word} aria-hidden="true">
          {[...word].map((char, c) => (
            <span className="letter-mask" key={`${char}-${c}`}>
              <motion.span
                className="letter"
                initial={{ y: "115%", rotate: 8 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.15 + w * 0.2 + c * 0.04, ease: EASE }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

function RotatingPhrase() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % heroPhrases.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <span className="rotator">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={heroPhrases[index]}
          className="rotator-text"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {heroPhrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Portrait() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 18,
  });

  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      className="portrait"
      initial={{ opacity: 0, scale: 0.92, clipPath: "inset(12% 12% 12% 12% round 28px)" }}
      animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
      transition={{ duration: 1.3, delay: 0.35, ease: EASE }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      <img src={portrait} alt="Portrait of Edis Bantak" width="880" height="880" />
    </motion.div>
  );
}

export default function Hero() {
  // The hero is the first thing on the page, so raw scroll distance is enough.
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 800], [0, 110]);
  const visualY = useTransform(scrollY, [0, 800], [0, 46]);
  const fade = useTransform(scrollY, [0, 640], [1, 0]);

  const item = (delay) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section className="hero" id="top">
      <NetworkCanvas />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div className="hero-content" style={{ y: contentY, opacity: fade }}>
          <motion.p className="hero-eyebrow" {...item(0.1)}>
            <span className="pulse-dot" aria-hidden="true" />
            {profile.role}
          </motion.p>

          <AnimatedName text={profile.name} />

          <motion.p className="hero-line" {...item(0.75)}>
            <span>I build</span> <RotatingPhrase />
          </motion.p>

          <motion.p className="hero-copy" {...item(0.9)}>
            Full-stack products with Java, Spring Boot, React, TypeScript and AI, from
            the first migration to the published container image.
          </motion.p>

          <motion.div className="hero-actions" {...item(1.05)}>
            <Magnetic>
              <a className="btn btn-primary btn-lg" href="#projects">
                View projects
                <ArrowIcon size={17} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                className="btn btn-ghost btn-lg"
                href={profile.cv}
                target="_blank"
                rel="noopener noreferrer"
              >
                View CV
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" style={{ y: visualY, opacity: fade }}>
          <Portrait />
        </motion.div>
      </div>

      <motion.a
        className="scroll-cue"
        href="#about"
        aria-label="Scroll to about section"
        style={{ opacity: fade }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <DownIcon size={18} />
      </motion.a>
    </section>
  );
}
