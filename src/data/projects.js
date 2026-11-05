// Content is taken from each repository's README on github.com/edisban.
// `languages` holds the byte counts reported by the GitHub languages API.
// `arch` places nodes on a grid: c = column (flow direction), r = row.

export const projects = [
  {
    id: "robofriend",
    name: "RoboFriend",
    short: "RF",
    accent: "#a78bfa",
    tagline: "An AI companion that remembers.",
    summary:
      "A full-stack AI chat app that talks like a friend, remembers your life and keeps your reminders and lists, in Greek or English, by text or voice.",
    tags: ["AI", "Spring Boot"],
    stack: ["Spring Boot 4", "React 19", "pgvector", "FastAPI", "Groq", "Docker"],
    facts: [
      { value: "SSE", label: "word-by-word streaming" },
      { value: "384-dim", label: "memory embeddings" },
      { value: "15 min", label: "JWT, rotating refresh" },
    ],
    repo: "https://github.com/edisban/Robofriend",
    demo: "https://github.com/edisban/Robofriend#demo",
    languages: {
      Java: 157841,
      TypeScript: 136215,
      Python: 6851,
      Shell: 3118,
      Dockerfile: 2404,
      HTML: 741,
      JavaScript: 591,
    },
    arch: {
      nodes: [
        { id: "web", label: "React app", sub: "TypeScript, MUI", c: 0, r: 1 },
        { id: "nginx", label: "nginx", sub: "proxies /api", c: 1, r: 1 },
        { id: "api", label: "Spring Boot", sub: "prompts, streaming", c: 2, r: 1 },
        { id: "llm", label: "Groq", sub: "streamed LLM", c: 3, r: 0 },
        { id: "mem", label: "Memory service", sub: "FastAPI, vectors", c: 3, r: 1 },
        { id: "db", label: "PostgreSQL", sub: "+ pgvector", c: 3, r: 2 },
      ],
      edges: [
        ["web", "nginx"],
        ["nginx", "api"],
        ["api", "llm"],
        ["api", "mem"],
        ["api", "db"],
        ["mem", "db"],
      ],
    },
    highlights: [
      "Streaming chat with regenerate, edit and delete",
      "Dated long-term memory with semantic search; stats stay current instead of duplicating",
      "Natural-language reminders in your timezone, delivered as chat messages",
      "Shopping, to-do, uni and work lists managed in conversation",
      "A daily check-in when something matters today",
      "Voice mode with an animated wave, in Greek and English",
    ],
    engineering: [
      "The backend loads memories, stats, reminders and lists, builds one prompt and streams Groq's answer as Server-Sent Events.",
      "The model's output ends in a hidden JSON part listing facts, reminders and list changes for the backend to save.",
      "15-minute access JWT plus a 30-day refresh token, stored hashed and rotated on every use. Reusing an old one ends all sessions.",
      "HttpOnly, Secure, SameSite=Strict cookies with CSRF protection on every state-changing request.",
    ],
    quality:
      "Unit tests, @WebMvcTest security tests and Testcontainers integration tests against real PostgreSQL. CI runs them on every push, then lints and builds the frontend.",
  },
  {
    id: "healthscan",
    name: "Health Scan",
    short: "HS",
    accent: "#4ade80",
    tagline: "Know what you eat and use, in seconds.",
    summary:
      "A mobile app that scans barcodes and fruit photos and returns a 0–100 health score with positives, negatives, ingredients and nutrition facts.",
    tags: ["AI", "Spring Boot", "Mobile"],
    stack: ["React Native", "Expo", "Spring Boot 3", "FastAPI", "PostgreSQL", "Docker"],
    facts: [
      { value: "5", label: "product databases" },
      { value: "0–100", label: "LLM health score" },
      { value: "EL / EN", label: "per-language cache" },
    ],
    repo: "https://github.com/edisban/HealthScan",
    languages: { TypeScript: 81147, Java: 57105, Python: 17162, Dockerfile: 453 },
    arch: {
      nodes: [
        { id: "app", label: "Mobile app", sub: "Expo, TypeScript", c: 0, r: 1 },
        { id: "api", label: "Spring Boot", sub: "lookup chain", c: 1, r: 1 },
        { id: "ai", label: "AI service", sub: "FastAPI", c: 2, r: 0 },
        { id: "db", label: "PostgreSQL", sub: "product cache", c: 2, r: 1 },
        { id: "src", label: "Product data", sub: "5 open sources", c: 2, r: 2 },
        { id: "llm", label: "Groq", sub: "LLM + vision", c: 3, r: 0 },
      ],
      edges: [
        ["app", "api"],
        ["api", "ai"],
        ["api", "db"],
        ["api", "src"],
        ["ai", "llm"],
      ],
    },
    highlights: [
      "Barcode lookup across five free product databases, scored by an LLM",
      "Unknown products fall back to an automatic web search, then a label photo read by a vision model",
      "Fruit quality check: identifies the fruit and rates it fresh, spoiled or uncertain",
      "Every analyzed product is cached in PostgreSQL per language",
      "Greek and English, light and dark themes, a small glass design system",
    ],
    engineering: [
      "A separate Python AI service holds the only Groq key, so each side can scale or be replaced independently.",
      "One scoring path: label photos and web search only identify a product, so results stay consistent whatever the source.",
      "Lookup chain runs cheapest first: open databases, rate-limited APIs, then a web search the user can skip.",
      "Failed searches are remembered for a day to protect the API quota. Concurrent scans of a new barcode are safe.",
    ],
    quality:
      "JUnit, Mockito and MockMvc on the backend, pytest on the AI service, Jest and React Native Testing Library on mobile. No test needs a key or network. CI publishes both images to GHCR.",
  },
  {
    id: "rantevu",
    name: "Rantevu",
    short: "RV",
    accent: "#fb7185",
    tagline: "Booking that cannot double-book.",
    summary:
      "A full-stack platform connecting clients with doctors and other professionals: search, book a slot, chat live and manage appointments.",
    tags: ["Spring Boot"],
    stack: ["Spring Boot 4", "React", "WebSocket", "PostgreSQL", "Flyway", "Docker"],
    facts: [
      { value: "20", label: "integration tests" },
      { value: "STOMP", label: "live chat" },
      { value: "DB-level", label: "double-booking guard" },
    ],
    repo: "https://github.com/edisban/Rantevu",
    languages: {
      TypeScript: 105611,
      Java: 75491,
      CSS: 6597,
      PLpgSQL: 1421,
      HTML: 798,
      Dockerfile: 495,
    },
    arch: {
      nodes: [
        { id: "client", label: "Clients", sub: "search, book", c: 0, r: 0 },
        { id: "pro", label: "Providers", sub: "accept, decline", c: 0, r: 2 },
        { id: "sec", label: "Spring Security", sub: "JWT cookie, CSRF", c: 1, r: 1 },
        { id: "rest", label: "REST API", sub: "bookings, profiles", c: 2, r: 0 },
        { id: "ws", label: "WebSocket", sub: "STOMP chat", c: 2, r: 2 },
        { id: "db", label: "PostgreSQL", sub: "Flyway schema", c: 3, r: 1 },
      ],
      edges: [
        ["client", "sec"],
        ["pro", "sec"],
        ["sec", "rest"],
        ["sec", "ws"],
        ["rest", "db"],
        ["ws", "db"],
      ],
    },
    highlights: [
      "Search professionals by name, specialty, area or category",
      "Date and time-slot booking: taken slots are blocked and a database constraint prevents double booking",
      "Clients cancel; providers accept or decline",
      "Live chat with unread badges between people who share an appointment",
      "Provider dashboard with stats, pending and upcoming views",
      "Animated intro, dark and light modes, EN/GR language switcher",
    ],
    engineering: [
      "JWT in an HttpOnly, SameSite=Lax cookie, with CSRF protection on every state-changing request.",
      "Login rate limiting: 5 failures per username or 30 per IP in 15 minutes.",
      "Security headers including Content-Security-Policy; the WebSocket handshake requires the login cookie and the site's own origin.",
      "The database is not exposed outside Docker and the API port is bound to localhost.",
    ],
    quality:
      "20 Testcontainers integration tests cover auth, CSRF, lockout, double booking, chat access and account deletion. CI publishes images to GHCR; Dependabot opens weekly updates.",
  },
  {
    id: "project-manager",
    name: "Project Manager",
    short: "PM",
    accent: "#60a5fa",
    tagline: "Organize projects and the students on them.",
    summary:
      "A full-stack app with a dashboard, guided tour, per-user data ownership and search in any alphabet, secured from the cookie to the container.",
    tags: ["Spring Boot"],
    stack: ["Spring Boot 3.5", "React 19", "TanStack Query", "Redis", "PostgreSQL", "Playwright"],
    facts: [
      { value: "4-stage", label: "CI/CD with E2E" },
      { value: "Redis", label: "token revocation" },
      { value: "SameSite", label: "Strict auth cookie" },
    ],
    repo: "https://github.com/edisban/Project-manager",
    languages: {
      TypeScript: 225432,
      Java: 126334,
      JavaScript: 1849,
      Dockerfile: 1845,
      HTML: 558,
    },
    arch: {
      nodes: [
        { id: "web", label: "Browser", sub: "same origin", c: 0, r: 1 },
        { id: "nginx", label: "nginx", sub: "SPA + /api proxy", c: 1, r: 1 },
        { id: "api", label: "Spring Boot", sub: "security, JPA", c: 2, r: 1 },
        { id: "db", label: "PostgreSQL", sub: "Flyway migrations", c: 3, r: 0 },
        { id: "redis", label: "Redis", sub: "revocation, limits", c: 3, r: 2 },
      ],
      edges: [
        ["web", "nginx"],
        ["nginx", "api"],
        ["api", "db"],
        ["api", "redis"],
      ],
    },
    highlights: [
      "Public landing page, then an overview dashboard with totals and daily activity",
      "Guided welcome tour, replayable from the account menu",
      "Projects: create, rename, delete, search, sort and paginate",
      "Students: partial search by name or ID in any alphabet, including Greek",
      "Users see only their own data; an administrator manages everything",
    ],
    engineering: [
      "SPA and API share one origin, which allows the auth cookie to be SameSite=Strict.",
      "Logout and account deletion revoke the token server-side, with its hash held in Redis until expiry.",
      "5 failed logins per username and IP return HTTP 429 for 15 minutes.",
      "Other users' records respond with 404, so their existence is not revealed.",
    ],
    quality:
      "JUnit 5, Mockito and Testcontainers on the server; Vitest, Testing Library and MSW on the client; Playwright end-to-end on desktop and mobile against the full Compose stack.",
  },
  {
    id: "vintique",
    name: "Vintique",
    short: "VQ",
    accent: "#e0b354",
    tagline: "A marketplace for one-of-a-kind pieces.",
    summary:
      "A community marketplace for vintage and pre-loved fashion and objects: list, browse, message sellers and buy, with every listing a single item.",
    tags: ["Next.js"],
    stack: ["Next.js 16", "React 19", "Prisma", "Better Auth", "PostgreSQL", "Docker"],
    facts: [
      { value: "30", label: "integration tests" },
      { value: "1 order", label: "per seller at checkout" },
      { value: "Race-safe", label: "same-item purchases tested" },
    ],
    repo: "https://github.com/edisban/Vintique",
    languages: { TypeScript: 166526, Dockerfile: 1323, JavaScript: 465, CSS: 154 },
    arch: {
      nodes: [
        { id: "web", label: "Browser", sub: "MUI, glass UI", c: 0, r: 1 },
        { id: "next", label: "Next.js 16", sub: "App Router, API", c: 1, r: 1 },
        { id: "prisma", label: "Prisma", sub: "migrations", c: 2, r: 0 },
        { id: "auth", label: "Better Auth", sub: "DB sessions", c: 2, r: 2 },
        { id: "db", label: "PostgreSQL", sub: "version 16", c: 3, r: 1 },
      ],
      edges: [
        ["web", "next"],
        ["next", "prisma"],
        ["next", "auth"],
        ["prisma", "db"],
        ["auth", "db"],
      ],
    },
    highlights: [
      "Shop with search, category filters, sorting and server-side pagination",
      "Bag grouped by seller, with checkout creating one order per seller",
      "Free listings with drag-and-drop photos, sold and relist flows",
      "Buyer-seller messaging with unread counts and seen receipts",
      "Orders followed from purchase to shipped to received",
      "Vintage palette in light and dark, with no flash on load",
    ],
    engineering: [
      "Route Handlers provide a REST API, with sessions in httpOnly cookies via Better Auth.",
      "Checkout is transactional and tested with two buyers purchasing the same item at the same moment.",
      "Multi-stage, slim, non-root Docker image that applies migrations on start.",
      "Payment is simulated in test mode; the provider integration point is marked in the checkout route.",
    ],
    quality:
      "30 Vitest integration tests call the real route handlers against real PostgreSQL. CI runs lint, types, tests and a production build, then publishes the image to GHCR.",
  },
];

export const projectFilters = ["All", "AI", "Spring Boot", "Next.js", "Mobile"];

export const languageColors = {
  Java: "#d9822b",
  TypeScript: "#3f8cdb",
  Python: "#e3c04f",
  CSS: "#9d7bdc",
  Other: "#7c8794",
};

// Shares under 2% are folded into "Other" so the bar stays legible.
export function languageShares(languages) {
  const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);
  const shares = [];
  let other = 0;
  for (const [name, bytes] of Object.entries(languages)) {
    const pct = (bytes / total) * 100;
    if (pct < 2) other += pct;
    else shares.push({ name, pct });
  }
  shares.sort((a, b) => b.pct - a.pct);
  if (other > 0) shares.push({ name: "Other", pct: other });
  return shares;
}
