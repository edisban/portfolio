import { useState } from "react";
import { motion } from "motion/react";
import { extraction } from "../data/projects";
import { EASE } from "../lib/motion";

const TICKS = [0, 25, 50, 75, 100];
const SERIES = extraction.variants;

function Legend() {
  return (
    <ul className="xchart-legend">
      {SERIES.map((variant) => (
        <li key={variant.id}>
          <span className={`xchart-swatch s-${variant.id}`} aria-hidden="true" />
          {variant.label}
        </li>
      ))}
    </ul>
  );
}

function Bars({ onHover }) {
  return (
    <div className="xchart" role="img" aria-label="Exact-match accuracy per field for rules, a prompted LLM and a fine-tuned LLM. Use the table view for the values.">
      <div className="xchart-grid" aria-hidden="true">
        {TICKS.map((tick) => (
          <span key={tick} style={{ left: `${tick}%` }} />
        ))}
      </div>

      {extraction.fields.map((field, row) => {
        const headline = field.name === "All 6";
        return (
          <div key={field.name} className={`xchart-row ${headline ? "is-headline" : ""}`}>
            <span className="xchart-label">{field.name}</span>
            <div className="xchart-bars">
              {SERIES.map((variant, s) => {
                const value = field[variant.id];
                return (
                  <div
                    key={variant.id}
                    className="xchart-hit"
                    onMouseEnter={(event) => onHover({ field: field.name, variant, value, event })}
                    onMouseMove={(event) => onHover({ field: field.name, variant, value, event })}
                    onMouseLeave={() => onHover(null)}
                  >
                    <motion.span
                      className={`xchart-bar s-${variant.id} ${value === 0 ? "is-zero" : ""}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: value === 0 ? 3 : `${value}%` }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 0.9, delay: 0.1 + row * 0.06 + s * 0.05, ease: EASE }}
                    />
                    {headline && <span className="xchart-value">{value.toFixed(1)}%</span>}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="xchart-axis" aria-hidden="true">
        {TICKS.map((tick) => (
          <span key={tick} style={{ left: `${tick}%` }}>
            {tick}%
          </span>
        ))}
      </div>
    </div>
  );
}

function DataTable() {
  return (
    <div className="xtable-wrap">
      <table className="xtable">
        <caption className="sr-only">
          Exact-match accuracy on {extraction.receipts} receipts, invalid output and median latency
        </caption>
        <thead>
          <tr>
            <th scope="col">Field</th>
            {SERIES.map((variant) => (
              <th key={variant.id} scope="col">
                {variant.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {extraction.fields.map((field) => (
            <tr key={field.name}>
              <th scope="row">{field.name}</th>
              {SERIES.map((variant) => (
                <td key={variant.id}>{field[variant.id].toFixed(1)}%</td>
              ))}
            </tr>
          ))}
          <tr>
            <th scope="row">Invalid JSON</th>
            {SERIES.map((variant) => (
              <td key={variant.id}>{extraction.invalidJson[variant.id].toFixed(1)}%</td>
            ))}
          </tr>
          <tr>
            <th scope="row">Latency (median)</th>
            {extraction.latency.map((item) => (
              <td key={item.id}>
                {item.ms.toLocaleString("en-US")} ms, {item.hardware}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function ExtractionChart() {
  const [view, setView] = useState("chart");
  const [tip, setTip] = useState(null);

  const onHover = (data) => {
    if (!data) {
      setTip(null);
      return;
    }
    const box = data.event.currentTarget.closest(".xchart").getBoundingClientRect();
    setTip({ ...data, x: data.event.clientX - box.left, y: data.event.clientY - box.top });
  };

  return (
    <figure className="xchart-card">
      <div className="xchart-head">
        <Legend />
        <div className="seg" role="group" aria-label="Show as">
          {["chart", "table"].map((option) => (
            <button
              key={option}
              type="button"
              className={view === option ? "is-active" : ""}
              aria-pressed={view === option}
              onClick={() => setView(option)}
            >
              {option === "chart" ? "Chart" : "Table"}
            </button>
          ))}
        </div>
      </div>

      {view === "chart" ? (
        <div className="xchart-stage">
          <Bars onHover={onHover} />
          {tip && (
            <div className="xchart-tip" style={{ left: tip.x, top: tip.y }} aria-hidden="true">
              <span className={`xchart-swatch s-${tip.variant.id}`} />
              <span>
                <strong>{tip.value.toFixed(1)}%</strong> {tip.field}
                <small>{tip.variant.label}</small>
              </span>
            </div>
          )}
        </div>
      ) : (
        <DataTable />
      )}

      <div className="xlatency">
        {extraction.latency.map((item) => {
          const variant = SERIES.find((v) => v.id === item.id);
          return (
            <div key={item.id} className="xlatency-tile">
              <span className="xlatency-name">
                <span className={`xchart-swatch s-${item.id}`} aria-hidden="true" />
                {variant.label}
              </span>
              <strong>{item.ms.toLocaleString("en-US")} ms</strong>
              <span className="xlatency-note">median per receipt, {item.hardware}</span>
            </div>
          );
        })}
      </div>

      <figcaption>
        {extraction.receipts} receipts from shops no model was trained on, exact match per field. “All 6” is how
        often the owner has nothing to correct.
      </figcaption>
    </figure>
  );
}
