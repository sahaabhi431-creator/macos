export const mockPortfolioData = {
  personal: {
    name: "Abhiral Saha",
    title: "Backend Engineer",
    tagline: "Architecting scalable systems, one microservice at a time",
    email: "abhiralsaha568@gmail.com",
    phone: "(+91) 63976-74637",
    portfolio: "abhiralsaha",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abhiral",
    bio: "Backend Engineer specializing in Node.js/TypeScript, distributed systems, and cloud-native APIs. Creator of the Welder Framework — an AI-native backend framework for secure, modular, and scalable development."
  },

  projects: [
    {
      id: 1,
      name: "Welder Framework",
      category: "Open Source",
      description: "AI-Powered Backend Framework with auto-loaders, plugin sandboxing, AI CLI, and runtime error watcher",
      tech: ["Node.js", "TypeScript", "AI/ML", "CLI"],
      highlights: [
        "2x developer velocity improvement",
        "55% faster debugging",
        "Enterprise-grade security compliance",
        "Auto-loaders and plugin sandboxing"
      ],
      image: "https://images.unsplash.com/photo-1555952494-efd681c7e3f9",
      date: "2024 - Present",
      status: "Ongoing"
    },
    {
      id: 2,
      name: "Event-Driven Billing Service",
      category: "Microservices",
      description: "Designed billing workflows with Kafka, SAGA pattern, and Outbox/Inbox ensuring exactly-once semantics",
      tech: ["Kafka", "SAGA", "PostgreSQL", "Node.js"],
      highlights: [
        "Exactly-once semantics",
        "Retry-safe compensation logic",
        "Event sourcing implementation",
        "Distributed transactions"
      ],
      image: "https://images.unsplash.com/photo-1667372459510-55b5e2087cd0",
      date: "2024",
      status: "Completed"
    },
    {
      id: 3,
      name: "High-Throughput Image API",
      category: "Performance",
      description: "Optimized image processing API with Node.js streams achieving p95=120ms @1k RPS",
      tech: ["Fastify", "AWS S3", "Kubernetes", "KEDA"],
      highlights: [
        "p95 latency: 120ms @ 1k RPS",
        "Auto-scaling with KEDA + K8s HPA",
        "Optimized Node.js streams",
        "CDN integration"
      ],
      image: "https://images.unsplash.com/photo-1667984390538-3dea7a3fe33d",
      date: "2024",
      status: "Completed"
    },
    {
      id: 4,
      name: "Microservices Platform",
      category: "Architecture",
      description: "Architected platform handling 1M+ daily requests with Node.js and PostgreSQL",
      tech: ["Node.js", "PostgreSQL", "Redis", "gRPC"],
      highlights: [
        "1M+ daily requests",
        "38% latency reduction",
        "Redis caching layer",
        "gRPC service mesh"
      ],
      image: "https://images.unsplash.com/photo-1667372459567-3853510dd5ce",
      date: "2024",
      status: "Production"
    },
    {
      id: 5,
      name: "Observability Stack",
      category: "DevOps",
      description: "Built monitoring stack with OpenTelemetry, Prometheus, and Grafana reducing MTTR by 40%",
      tech: ["OpenTelemetry", "Prometheus", "Grafana", "K8s"],
      highlights: [
        "MTTR reduced by 40%",
        "Distributed tracing",
        "Custom metrics & alerts",
        "Real-time dashboards"
      ],
      image: "https://images.unsplash.com/photo-1536104968055-4d61aa56f46a",
      date: "2024",
      status: "Production"
    },
    {
      id: 6,
      name: "Multi-Tenant SaaS Backend",
      category: "SaaS",
      description: "Built scalable multi-tenant backend with Express, Prisma, and PostgreSQL",
      tech: ["Express", "Prisma", "PostgreSQL", "AWS"],
      highlights: [
        "Tenant isolation",
        "Row-level security",
        "Automated CI/CD",
        "AWS ECS deployment"
      ],
      image: "https://images.unsplash.com/photo-1763568258696-32147bb44379",
      date: "2024",
      status: "Completed"
    }
  ],

  experience: [
    {
      id: 1,
      title: "Backend Engineer",
      company: "JSI Software Solution",
      period: "Aug 2024 – Mar 2025",
      description: [
        "Architected microservices platform handling 1M+ daily requests",
        "Reduced latency 38% with Redis, gRPC, and optimized DB queries",
        "Built observability stack reducing MTTR by 40%",
        "Implemented Kafka-based workflows and K8s canary deployments"
      ],
      current: false
    },
    {
      id: 2,
      title: "Freelance Backend Engineer",
      company: "Remote",
      period: "Present",
      description: [
        "Built multi-tenant SaaS backend with Express, Prisma, PostgreSQL",
        "Automated CI/CD pipelines via GitHub Actions to AWS ECS"
      ],
      current: true
    },
    {
      id: 3,
      title: "Web Developer Intern",
      company: "Cetpa Infotech (Noida)",
      period: "Jun 2023 – Jul 2023",
      description: [
        "Developed WebSocket gateways with sharding increasing throughput by 40%",
        "Added circuit breakers, rate limiting, and health checks"
      ],
      current: false
    }
  ],

  skills: {
    languages: ["TypeScript", "JavaScript", "Python", "C++", "SQL"],
    frameworks: ["Fastify", "NestJS", "Express", "GraphQL", "Prisma"],
    databases: ["PostgreSQL", "Redis", "MongoDB", "Kafka", "RabbitMQ", "gRPC"],
    devops: ["Docker", "Kubernetes", "Terraform", "AWS", "GCP", "GitHub Actions"],
    security: ["OAuth2/OIDC", "JWT", "RBAC", "Zero-Trust", "WAF"],
    testing: ["Jest", "k6", "Pact", "Playwright", "OpenTelemetry", "Prometheus"]
  },

  education: {
    degree: "B.Tech Computer Science & Engineering",
    institution: "Teerthanker Mahaveer University",
    period: "2020–2024",
    focus: "Distributed Systems, Cloud Infrastructure, Secure Architectures"
  },

  socialLinks: [
    { name: "Email", url: "mailto:abhiralsaha568@gmail.com", icon: "mail" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
    { name: "GitHub", url: "https://github.com", icon: "github" },
    { name: "Twitter", url: "https://twitter.com", icon: "twitter" }
  ]
};
