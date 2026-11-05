import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { EASE, useMediaQuery } from "../lib/motion";

const LAYOUTS = {
  wide: { width: 640, nodeW: 132, nodeH: 58, cell: 169, rowCell: 88 },
  tall: { nodeH: 56, cell: 92 },
};
const TALL_WIDTH = 348;

// Wide screens flow left to right; narrow ones rotate the grid to flow top to
// bottom, so labels stay readable instead of shrinking with the SVG.
function computeLayout(nodes, tall) {
  const rows = Math.max(...nodes.map((n) => n.r)) + 1;
  const cols = Math.max(...nodes.map((n) => n.c)) + 1;
  const placed = {};

  if (tall) {
    const { nodeH, cell } = LAYOUTS.tall;
    const cellW = TALL_WIDTH / rows;
    const nodeW = cellW - 10;
    for (const n of nodes) {
      placed[n.id] = { ...n, x: n.r * cellW + 5, y: n.c * cell + 2, w: nodeW, h: nodeH };
    }
    return { placed, width: TALL_WIDTH, height: cols * cell - (cell - nodeH) + 4, nodeW };
  }

  const { width, nodeW, nodeH, cell, rowCell } = LAYOUTS.wide;
  for (const n of nodes) {
    placed[n.id] = { ...n, x: n.c * cell + 1, y: n.r * rowCell + 2, w: nodeW, h: nodeH };
  }
  return { placed, width, height: rows * rowCell - (rowCell - nodeH) + 4, nodeW };
}

function edgePath(a, b, tall) {
  const mainAxisSame = tall ? a.y === b.y : a.x === b.x;

  // Nodes stacked across the flow direction connect edge to edge in a line.
  if (mainAxisSame) {
    return tall
      ? `M${a.x + a.w} ${a.y + a.h / 2} L${b.x} ${b.y + b.h / 2}`
      : `M${a.x + a.w / 2} ${a.y + a.h} L${b.x + b.w / 2} ${b.y}`;
  }

  if (tall) {
    const x1 = a.x + a.w / 2;
    const y1 = a.y + a.h;
    const x2 = b.x + b.w / 2;
    const y2 = b.y;
    const midY = (y1 + y2) / 2;
    return `M${x1} ${y1} C${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
  }

  const x1 = a.x + a.w;
  const y1 = a.y + a.h / 2;
  const x2 = b.x;
  const y2 = b.y + b.h / 2;
  const midX = (x1 + x2) / 2;
  return `M${x1} ${y1} C${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
}

export default function ArchDiagram({ arch, name, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const tall = useMediaQuery("(max-width: 640px)");
  const { placed, width, height, nodeW } = computeLayout(arch.nodes, tall);
  const labelSize = tall ? (nodeW < 110 ? 11 : 12.5) : 14.5;
  const subSize = tall ? (nodeW < 110 ? 8.4 : 9.6) : 11;

  return (
    <svg
      ref={ref}
      className="arch"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${name} architecture: ${arch.nodes.map((n) => n.label).join(", ")}`}
    >
      {arch.edges.map(([from, to], i) => {
        const d = edgePath(placed[from], placed[to], tall);
        return (
          <g key={`${from}-${to}-${tall}`}>
            <motion.path
              className="arch-edge"
              d={d}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: delay + 0.2 + i * 0.1, ease: EASE }}
            />
            {inView && !reduced && (
              <circle className="arch-packet" r="3">
                <animateMotion
                  dur={`${2.2 + (i % 3) * 0.5}s`}
                  begin={`-${i * 0.35}s`}
                  repeatCount="indefinite"
                  path={d}
                  calcMode="spline"
                  keyTimes="0;1"
                  keySplines="0.45 0 0.55 1"
                />
              </circle>
            )}
          </g>
        );
      })}

      {Object.values(placed).map((node, i) => (
        <motion.g
          key={node.id}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: delay + i * 0.07, ease: EASE }}
        >
          <rect className="arch-node" x={node.x} y={node.y} width={node.w} height={node.h} rx="10" />
          <text
            className="arch-label"
            x={node.x + node.w / 2}
            y={node.y + node.h / 2 - 3}
            textAnchor="middle"
            fontSize={labelSize}
          >
            {node.label}
          </text>
          <text
            className="arch-sub"
            x={node.x + node.w / 2}
            y={node.y + node.h / 2 + 13}
            textAnchor="middle"
            fontSize={subSize}
          >
            {node.sub}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}
