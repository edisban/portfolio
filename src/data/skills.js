// Each skill lists the projects whose README or repository shows it in use.
export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "React", used: ["robofriend", "rantevu", "project-manager", "vintique"] },
      { name: "TypeScript", used: ["robofriend", "healthscan", "rantevu", "project-manager", "vintique"] },
      { name: "Next.js", used: ["vintique"] },
      { name: "React Native + Expo", used: ["healthscan"] },
      { name: "Material UI", used: ["robofriend", "rantevu", "project-manager", "vintique"] },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Java + Spring Boot", used: ["robofriend", "healthscan", "rantevu", "project-manager"] },
      { name: "Spring Security + JWT", used: ["robofriend", "rantevu", "project-manager"] },
      { name: "JPA / Hibernate", used: ["robofriend", "healthscan", "project-manager"] },
      { name: "Realtime (SSE, WebSocket)", used: ["robofriend", "rantevu"] },
      { name: "Python + FastAPI", used: ["robofriend", "healthscan"] },
    ],
  },
  {
    title: "Data",
    skills: [
      { name: "PostgreSQL", used: ["robofriend", "healthscan", "rantevu", "project-manager", "vintique"] },
      { name: "Flyway", used: ["robofriend", "rantevu", "project-manager"] },
      { name: "Redis", used: ["project-manager"] },
      { name: "Prisma", used: ["vintique"] },
      { name: "pgvector", used: ["robofriend"] },
    ],
  },
  {
    title: "AI",
    skills: [
      { name: "LLM integration (Groq)", used: ["robofriend", "healthscan"] },
      { name: "Embeddings + semantic search", used: ["robofriend"] },
      { name: "Vision models", used: ["healthscan"] },
    ],
  },
  {
    title: "Testing",
    skills: [
      { name: "JUnit + Mockito", used: ["healthscan", "project-manager"] },
      { name: "Testcontainers", used: ["robofriend", "rantevu", "project-manager"] },
      { name: "Vitest", used: ["rantevu", "project-manager", "vintique"] },
      { name: "Testing Library", used: ["healthscan", "project-manager"] },
      { name: "Playwright", used: ["project-manager"] },
    ],
  },
  {
    title: "Delivery",
    skills: [
      { name: "Docker + Compose", used: ["robofriend", "healthscan", "rantevu", "project-manager", "vintique"] },
      { name: "GitHub Actions", used: ["robofriend", "healthscan", "rantevu", "project-manager", "vintique"] },
      { name: "GHCR images", used: ["healthscan", "rantevu", "project-manager", "vintique"] },
    ],
  },
];

export const foundations = ["HTML", "CSS", "JavaScript", "SQL", "REST APIs", "Maven", "Git", "GitHub"];
