// Content is taken from each repository's README on github.com/edisban.
// `languages` holds the byte counts reported by the GitHub languages API.
// `arch` places nodes on a grid: c = column (flow direction), r = row.

export const projects = [
  {
    id: "tameio",
    name: "Tameio",
    short: "TM",
    accent: "#38bdf8",
    tagline: "A small bank with the books built in.",
    summary:
      "A fictional bank for Greek small businesses: a current account, receipts read by AI into an expense book, and loan applications reviewed by bank staff.",
    tags: ["AI", "Spring Boot"],
    stack: ["Java 21", "Spring Modulith", "RabbitMQ", "PostgreSQL 17", "FastAPI", "Grafana"],
    facts: [
      { value: "6", label: "modules, enforced by tests" },
      { value: "Double-entry", label: "ledger for every movement" },
      { value: "4 eyes", label: "on every loan decision" },
    ],
    repo: "https://github.com/edisban/Tameio",
    languages: {
      Java: 417733,
      TypeScript: 286243,
      Python: 95665,
      PLpgSQL: 5449,
      JupyterNotebook: 4619,
      Dockerfile: 4283,
      JavaScript: 3449,
      HTML: 668,
    },
    arch: {
      nodes: [
        { id: "web", label: "React app", sub: "MUI, TanStack", c: 0, r: 1 },
        { id: "api", label: "Spring Boot", sub: "modular monolith", c: 1, r: 1 },
        { id: "db", label: "PostgreSQL", sub: "ledger, books", c: 2, r: 0 },
        { id: "mq", label: "RabbitMQ", sub: "reading queue", c: 2, r: 1 },
        { id: "s3", label: "SeaweedFS", sub: "S3 file storage", c: 2, r: 2 },
        { id: "ai", label: "Document AI", sub: "OCR, classifier", c: 3, r: 1 },
      ],
      edges: [
        ["web", "api"],
        ["api", "db"],
        ["api", "mq"],
        ["api", "s3"],
        ["mq", "ai"],
      ],
    },
    highlights: [
      "A current account with a Greek IBAN, every movement and the balance after it",
      "Receipts and invoices read by document AI: ΑΦΜ, date, amounts, VAT and a suggested category, which the owner checks",
      "An expense book with spending by month and category, VAT by quarter and a CSV export for the accountant",
      "Loan applications filled in from the account history and the expense book",
      "Bank staff review loans: an analyst recommends, a manager decides within their approval limit",
      "A back office to search and freeze accounts and see the general ledger and trial balance",
    ],
    engineering: [
      "A modular monolith: each module owns its tables, and a Spring Modulith test fails the build if one reaches into another.",
      "Modules talk through events stored in an outbox and sent to RabbitMQ after commit, with retries and a dead-letter queue.",
      "Money moves only through a double-entry ledger. The database refuses unbalanced entries, and accounts lock in a fixed order.",
      "Stateless sessions let several backend instances run behind nginx, and once-only jobs take a PostgreSQL advisory lock.",
    ],
    quality:
      "JUnit 5 and Testcontainers against real Postgres, RabbitMQ and S3; Vitest and Testing Library; Playwright end to end; pytest for the AI service; k6 load tests. Ten architecture decision records explain the design.",
    screenshots: [
      { key: "books", label: "Expense book", alt: "Tameio expense book for Jack's Café: spending by month, input VAT and confirmed documents" },
      { key: "case", label: "Loan review", alt: "Tameio loan case for Lola's Bakery: the manager's decision form and a four-factor risk score" },
      { key: "loans", label: "Loans", alt: "Tameio loans tab: a draft application and a disbursed loan with its review steps" },
      { key: "grafana", label: "Monitoring", alt: "Grafana dashboard for Tameio: requests, latency, JVM, database, reading queue and business figures" },
    ],
  },
  {
    id: "robofriend",
    name: "RoboFriend",
    short: "RF",
    accent: "#a78bfa",
    tagline: "An AI companion that remembers.",
    summary:
      "A full-stack AI chat app that talks like a friend, remembers what you tell it and keeps your reminders and lists, in Greek or English, by text or voice.",
    tags: ["AI", "Spring Boot"],
    stack: ["Spring Boot 4", "React 19", "pgvector", "FastAPI", "Groq", "Docker"],
    facts: [
      { value: "SSE", label: "word-by-word streaming" },
      { value: "384-dim", label: "memory embeddings" },
      { value: "Strict JSON", label: "schema for what to save" },
    ],
    repo: "https://github.com/edisban/Robofriend",
    demo: "https://github.com/edisban/Robofriend#readme",
    languages: {
      Java: 275026,
      TypeScript: 178115,
      Shell: 3306,
      Python: 2631,
      Dockerfile: 2399,
      HTML: 741,
      JavaScript: 591,
    },
    arch: {
      nodes: [
        { id: "web", label: "React app", sub: "TypeScript, MUI", c: 0, r: 1 },
        { id: "nginx", label: "nginx", sub: "proxies /api", c: 1, r: 1 },
        { id: "api", label: "Spring Boot", sub: "prompts, streaming", c: 2, r: 1 },
        { id: "llm", label: "Groq", sub: "streamed LLM", c: 3, r: 0 },
        { id: "embed", label: "Embeddings", sub: "FastAPI, stateless", c: 3, r: 1 },
        { id: "db", label: "PostgreSQL", sub: "+ pgvector", c: 3, r: 2 },
      ],
      edges: [
        ["web", "nginx"],
        ["nginx", "api"],
        ["api", "llm"],
        ["api", "embed"],
        ["api", "db"],
      ],
    },
    highlights: [
      "Streaming chat with regenerate, edit and delete, loading older messages as you scroll",
      "Dated memory found by meaning; values that change over time are updated, not duplicated",
      "Natural-language reminders in your timezone, delivered as chat messages",
      "Shopping and to-do lists managed in conversation",
      "A daily check-in and birthday wishes from your profile",
      "Voice mode, light and dark themes and a mobile layout",
    ],
    engineering: [
      "The reply streams as plain text; a second small call returns what to save, forced into a strict JSON schema and checked field by field.",
      "pgvector keeps memories next to the rest of the data, in one transaction and one backup.",
      "Each due reminder is claimed with one atomic update, so it is sent once even with several instances.",
      "Argon2id passwords, HttpOnly SameSite=Strict cookies, a 15-minute access token and a rotating 30-day refresh token.",
    ],
    quality:
      "Unit, web-layer and Testcontainers integration tests against real PostgreSQL; Vitest and React Testing Library; Playwright browser tests on desktop and mobile. GitHub Actions runs all three on every push.",
  },
  {
    id: "healthscan",
    name: "Health Scan",
    short: "HS",
    accent: "#4ade80",
    tagline: "Know what you eat and use, in seconds.",
    summary:
      "A mobile app that scans barcodes and fruit photos and returns a 0–100 health score with positives, negatives and ingredients.",
    tags: ["AI", "Spring Boot", "Mobile"],
    stack: ["React Native", "Expo", "Spring Boot 3", "FastAPI", "PostgreSQL", "Nginx + HTTPS"],
    facts: [
      { value: "271", label: "automated tests" },
      { value: "Nutri-Score", label: "based health score" },
      { value: "HTTPS", label: "with auto-renewed certificates" },
    ],
    repo: "https://github.com/edisban/HealthScan",
    demo: "https://github.com/edisban/HealthScan#readme",
    languages: {
      Java: 131216,
      TypeScript: 128650,
      Python: 34744,
      Shell: 1801,
      JavaScript: 1344,
      Dockerfile: 990,
    },
    arch: {
      nodes: [
        { id: "app", label: "Mobile app", sub: "Expo, TypeScript", c: 0, r: 1 },
        { id: "api", label: "Spring Boot", sub: "scoring, cache", c: 1, r: 1 },
        { id: "ai", label: "AI service", sub: "FastAPI", c: 2, r: 0 },
        { id: "db", label: "PostgreSQL", sub: "product cache", c: 2, r: 1 },
        { id: "src", label: "Product data", sub: "Open Facts + 4", c: 2, r: 2 },
        { id: "llm", label: "Groq", sub: "text + vision", c: 3, r: 0 },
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
      "Scans every common barcode format, including GS1 DataMatrix and Digital Link QR codes",
      "Score calculated from Nutri-Score, NOVA and additives, with an LLM explaining it",
      "Unknown products: a web search, then reading the ingredient label from a photo",
      "Fruit check: a vision model rates a fruit as fresh, spoiled or uncertain",
      "Recent scans, Greek and English, light and dark themes",
    ],
    engineering: [
      "Answers from a PostgreSQL cache, or asks three open databases at once before the small-quota APIs.",
      "The phone only talks to the backend, and only the AI service holds the Groq key behind a shared secret.",
      "Per-IP rate limits with Bucket4j, stricter on endpoints that call the AI, and RFC 9457 error responses.",
      "Nginx with automatic Let's Encrypt certificates, HSTS and security headers in production.",
    ],
    quality:
      "135 backend tests with an 80% coverage gate, 54 for the AI service, 61 mobile and 21 Playwright end-to-end. CI also scans with CodeQL, Gitleaks and Trivy, then publishes the Docker images.",
  },
  {
    id: "kratisi",
    name: "Kratisi",
    short: "KR",
    accent: "#fb7185",
    tagline: "Booking that cannot double-book.",
    summary:
      "A full-stack booking platform: clients find doctors, lawyers, trainers and more, book appointments and chat with them in real time.",
    tags: ["Spring Boot"],
    stack: ["Spring Boot 4", "React 19", "WebSocket", "PostgreSQL", "Redis", "Playwright"],
    facts: [
      { value: "Real-time", label: "status and chat" },
      { value: "DB-level", label: "double-booking guard" },
      { value: "2 browsers", label: "in end-to-end tests" },
    ],
    repo: "https://github.com/edisban/Kratisi",
    languages: {
      TypeScript: 135162,
      Java: 81754,
      CSS: 8963,
      PLpgSQL: 1421,
      HTML: 846,
      Dockerfile: 495,
    },
    arch: {
      nodes: [
        { id: "web", label: "React SPA", sub: "TanStack, STOMP", c: 0, r: 1 },
        { id: "nginx", label: "nginx", sub: "REST + WebSocket", c: 1, r: 1 },
        { id: "api", label: "Spring Boot", sub: "security, STOMP", c: 2, r: 1 },
        { id: "db", label: "PostgreSQL", sub: "Flyway schema", c: 3, r: 0 },
        { id: "redis", label: "Redis", sub: "login limits", c: 3, r: 2 },
      ],
      edges: [
        ["web", "nginx"],
        ["nginx", "api"],
        ["api", "db"],
        ["api", "redis"],
      ],
    },
    highlights: [
      "Search professionals by name, specialty, area or category",
      "30-minute slots, with double booking prevented at the database level",
      "Booking status and chat over WebSockets, with unread badges",
      "Cached server data, so screens open instantly and refresh in the background",
      "Professional dashboard and a profile editor with live preview",
      "Liquid-glass interface in Greek and English, dark and light",
    ],
    engineering: [
      "nginx serves the app and proxies /api and /ws, so the browser uses one origin and CORS stays off.",
      "Live WebSocket events invalidate the affected cached queries, so every open screen refreshes itself.",
      "Argon2id passwords, a JWT in an HttpOnly cookie with CSRF protection, and Redis-backed login rate limiting.",
      "WebSockets limited to signed-in users, the same origin and their own queues.",
    ],
    quality:
      "Testcontainers integration tests against real PostgreSQL and Redis, Vitest unit tests, and Playwright driving two real browsers through sign-up, booking, live status and chat. CI publishes images to GHCR.",
  },
  {
    id: "project-manager",
    name: "Project Manager",
    short: "PM",
    accent: "#fb923c",
    tagline: "Organize projects and the students on them.",
    summary:
      "For teachers, labs and internship leads: projects, students, a dashboard and search in any alphabet, with every account kept private.",
    tags: ["Spring Boot"],
    stack: ["Spring Boot 3.5", "React 19", "TanStack Query", "Redis", "PostgreSQL", "Playwright"],
    facts: [
      { value: "4-stage", label: "CI/CD with E2E" },
      { value: "Redis", label: "token revocation" },
      { value: "SameSite", label: "Strict auth cookie" },
    ],
    repo: "https://github.com/edisban/Project-manager",
    languages: {
      TypeScript: 226207,
      Java: 125715,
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
      "Argon2id passwords, and 5 failed logins per username and IP return HTTP 429 for 15 minutes.",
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

// Tameio's receipt-reading experiment: 247 receipts from shops no model saw.
// Exact-match accuracy per field, from the repository README.
export const extraction = {
  receipts: 247,
  variants: [
    { id: "rules", label: "Rules", detail: "regular expressions + a small classifier" },
    { id: "prompted", label: "Prompted LLM", detail: "Qwen2.5-0.5B-Instruct with a prompt" },
    { id: "tuned", label: "Fine-tuned LLM", detail: "the same model fine-tuned with LoRA" },
  ],
  fields: [
    { name: "ΑΦΜ", rules: 95.1, prompted: 66.8, tuned: 98.8 },
    { name: "Date", rules: 92.7, prompted: 43.3, tuned: 97.2 },
    { name: "Net", rules: 96.8, prompted: 0, tuned: 90.7 },
    { name: "VAT", rules: 97.6, prompted: 46.6, tuned: 98.0 },
    { name: "Total", rules: 97.2, prompted: 24.3, tuned: 98.0 },
    { name: "Category", rules: 85.4, prompted: 7.7, tuned: 44.5 },
    { name: "All 6", rules: 69.2, prompted: 0, tuned: 37.2 },
  ],
  invalidJson: { rules: 0, prompted: 33.2, tuned: 1.2 },
  latency: [
    { id: "rules", ms: 2, hardware: "CPU" },
    { id: "prompted", ms: 1930, hardware: "GPU" },
    { id: "tuned", ms: 1952, hardware: "GPU" },
  ],
  modelCard: "https://github.com/edisban/Tameio/blob/main/docs/models/field-extraction.md",
};
