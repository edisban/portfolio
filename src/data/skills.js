// Each skill lists the projects whose README or repository shows it in use.
export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React", used: ["tameio", "robofriend", "kratisi", "project-manager", "vintique"] },
      { name: "TypeScript", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager", "vintique"] },
      { name: "Next.js", used: ["vintique"] },
      { name: "React Native + Expo", used: ["healthscan"] },
      { name: "TanStack Query", used: ["tameio", "kratisi", "project-manager"] },
      { name: "Material UI", used: ["tameio", "robofriend", "kratisi", "project-manager", "vintique"] },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Java + Spring Boot", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager"] },
      { name: "Spring Security", used: ["tameio", "robofriend", "kratisi", "project-manager"] },
      { name: "Spring Modulith", used: ["tameio"] },
      { name: "JPA / Hibernate", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager"] },
      { name: "Realtime (SSE, WebSocket)", used: ["robofriend", "kratisi"] },
      { name: "Python + FastAPI", used: ["tameio", "robofriend", "healthscan"] },
    ],
  },
  {
    title: "Data and messaging",
    skills: [
      { name: "PostgreSQL", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager", "vintique"] },
      { name: "Flyway", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager"] },
      { name: "Redis", used: ["kratisi", "project-manager"] },
      { name: "RabbitMQ + outbox", used: ["tameio"] },
      { name: "S3 file storage", used: ["tameio"] },
      { name: "pgvector", used: ["robofriend"] },
      { name: "Prisma", used: ["vintique"] },
    ],
  },
  {
    title: "AI and ML",
    skills: [
      { name: "LLM integration (Groq)", used: ["robofriend", "healthscan"] },
      { name: "Embeddings + semantic search", used: ["robofriend"] },
      { name: "Vision models", used: ["healthscan"] },
      { name: "OCR + scikit-learn", used: ["tameio"] },
      { name: "LoRA fine-tuning + evaluation", used: ["tameio"] },
    ],
  },
  {
    title: "Testing",
    skills: [
      { name: "JUnit 5", used: ["tameio", "healthscan", "kratisi", "project-manager"] },
      { name: "Testcontainers", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager"] },
      { name: "Vitest", used: ["tameio", "robofriend", "kratisi", "project-manager", "vintique"] },
      { name: "Playwright", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager"] },
      { name: "pytest", used: ["tameio", "healthscan"] },
      { name: "k6 load tests", used: ["tameio"] },
    ],
  },
  {
    title: "Delivery and operations",
    skills: [
      { name: "Docker + Compose", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager", "vintique"] },
      { name: "GitHub Actions", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager", "vintique"] },
      { name: "nginx", used: ["tameio", "robofriend", "healthscan", "kratisi", "project-manager"] },
      { name: "GHCR images", used: ["healthscan", "kratisi", "project-manager", "vintique"] },
      { name: "Prometheus + Grafana", used: ["tameio"] },
      { name: "Security scans (CodeQL, Trivy)", used: ["healthscan"] },
    ],
  },
];

export const foundations = ["HTML", "CSS", "JavaScript", "SQL", "REST APIs", "Maven", "Git", "GitHub"];
