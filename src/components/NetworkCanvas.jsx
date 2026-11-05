import { useEffect, useRef } from "react";

const LINK_DISTANCE = 140;
const CURSOR_DISTANCE = 190;

function readColor() {
  return getComputedStyle(document.documentElement).getPropertyValue("--net-rgb").trim();
}

function createNodes(width, height) {
  const count = Math.min(70, Math.round((width * height) / 18000));
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.26,
    vy: (Math.random() - 0.5) * 0.26,
    r: 1 + Math.random() * 1.1,
  }));
}

// Slowly drifting service graph behind the hero. It pauses when off screen and
// draws a single still frame for visitors who prefer reduced motion.
export default function NetworkCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cursor = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let nodes = [];
    let frame = 0;
    let visible = true;
    let color = readColor();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(${color}, ${0.16 * (1 - dist / LINK_DISTANCE)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const toCursor = Math.hypot(a.x - cursor.x, a.y - cursor.y);
        if (toCursor < CURSOR_DISTANCE) {
          ctx.strokeStyle = `rgba(${color}, ${0.5 * (1 - toCursor / CURSOR_DISTANCE)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(cursor.x, cursor.y);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${color}, ${toCursor < CURSOR_DISTANCE ? 0.95 : 0.42})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }
      draw();
      frame = visible ? requestAnimationFrame(step) : 0;
    };

    const start = () => {
      if (!reduced && visible && !frame) frame = requestAnimationFrame(step);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
      draw();
    };

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      cursor.x = event.clientX - rect.left;
      cursor.y = event.clientY - rect.top;
    };
    const onPointerLeave = () => {
      cursor.x = -9999;
      cursor.y = -9999;
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    const resizer = new ResizeObserver(resize);
    const themeWatcher = new MutationObserver(() => {
      color = readColor();
      draw();
    });

    intersection.observe(canvas);
    resizer.observe(canvas);
    themeWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    start();

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resizer.disconnect();
      themeWatcher.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
