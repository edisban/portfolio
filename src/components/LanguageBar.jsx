import { motion } from "motion/react";
import { languageColors, languageShares } from "../data/projects";
import { EASE } from "../lib/motion";

export default function LanguageBar({ languages }) {
  const shares = languageShares(languages);

  return (
    <div className="lang">
      <div className="lang-bar" aria-hidden="true">
        {shares.map((share, i) => (
          <motion.span
            key={share.name}
            style={{ background: languageColors[share.name] ?? languageColors.Other }}
            initial={{ width: 0 }}
            whileInView={{ width: `${share.pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.3 + i * 0.08, ease: EASE }}
          />
        ))}
      </div>
      <ul className="lang-legend">
        {shares.map((share) => (
          <li key={share.name}>
            <span
              className="lang-dot"
              style={{ background: languageColors[share.name] ?? languageColors.Other }}
              aria-hidden="true"
            />
            {share.name} <span>{share.pct.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
