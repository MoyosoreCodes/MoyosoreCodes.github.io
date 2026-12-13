import { Project } from "@/types";

export const PROJECTS: Project[] = [
  // ── Personal / Shipped ────────────────────────────────────────────────────
  {
    id: "dotnet-service-template",
    name: ".NET Service Template",
    tagline: "Open-source starter for C# backend services",
    description:
      "A template for building backend services on .NET 10 minimal APIs. One file per endpoint, RFC 7807 errors, tenant-scoped DDD entities, interchangeable PostgreSQL and MongoDB providers, and a production transactional outbox.",
    longDescription:
      "I kept rebuilding the same foundations on every .NET service: endpoint discovery, validation, error shapes, auditing, auth and reliable event publishing. This template is those foundations done once and documented.\n\nThe sample Booking feature shows every pattern end to end. The outbox is the part I am most careful about: events are captured in the same transaction as the write, then relayed with leases, backoff, dead-lettering and replay, and it behaves the same on PostgreSQL and MongoDB.",
    status: "shipped",
    stack: ["C#", ".NET 10", "PostgreSQL", "MongoDB", "JWT", "GitHub Actions"],
    githubUrl: "https://github.com/MoyosoreCodes/dotnet-service-template",
    highlights: [
      "Transactional outbox with leases, backoff, dead-lettering and replay",
      "JWT access and refresh tokens with rotation and reuse detection",
      "Generic repository with PostgreSQL and MongoDB behind one interface",
      "Structured logging with sensitive-field redaction and one wide event per request",
    ],
    decisions: [
      "One file per endpoint, auto-discovered, so there is no route registration list to maintain",
      "Validation at the endpoint so services only hold rules that need stored state",
      "Identity always comes from the token, never from the request body",
    ],
    architecture: `flowchart LR
  Client-->Endpoint
  Endpoint-->|validated request|Service
  Service-->Repository
  Repository-->DB[(PostgreSQL or MongoDB)]
  Service-->|same transaction|Outbox[(Outbox)]
  Outbox-->|lease and relay|Publisher
  Publisher-->|retry, dead-letter|Consumers`,
    year: "2026",
  },
  {
    id: "wallet-ledger",
    name: "Wallet Ledger Service",
    tagline: "A double-entry wallet ledger made safe under concurrency",
    description:
      "A wallet service covering deposits, withdrawals and transfers that I took over and hardened: atomic balance updates, idempotency enforced by the database, a transactional outbox and self-healing transfers.",
    longDescription:
      "The service already existed with an unfinished transfer feature and unsafe money paths. A read-check-save balance flow could overspend under concurrent requests, and events were published to RabbitMQ inside the database transaction.\n\nI replaced the balance flow with a single conditional atomic update, moved idempotency into a unique index, staged events in an outbox, and added a sweeper that re-drives stuck transfers and then issues a compensating refund so the ledger stays append-only.",
    status: "shipped",
    stack: ["NestJS", "TypeScript", "MongoDB", "Redis", "RabbitMQ", "Docker", "Jest"],
    highlights: [
      "Ten concurrent withdrawals against a fixed balance: exactly the right number succeed, never negative",
      "Retries and message redelivery cannot double credit an account",
      "No event is published for a transfer that did not commit",
      "Dashboard reads moved from O(n) in memory to paginated aggregations on compound indexes",
    ],
    decisions: [
      "Unique index as the idempotency guarantee instead of an application-level check",
      "Invalidate-on-write for the Redis cache, because close writes can land out of order",
      "Compensating refund appends a new credit instead of rewriting the debit",
    ],
    architecture: `flowchart LR
  Client-->API[NestJS API]
  API-->|atomic conditional update|Mongo[(MongoDB)]
  API-->|same transaction|Outbox[(Outbox)]
  Outbox-->Relay
  Relay-->RabbitMQ
  RabbitMQ-->Settlement[Settlement consumer]
  Settlement-->Mongo
  Sweeper-->|re-drive or refund|Mongo
  API-->Redis[(Balance cache)]`,
    year: "2026",
  },
  {
    id: "hookpilot",
    name: "Hookpilot",
    tagline: "Self-hostable webhook capture, inspection and replay",
    description:
      "Create a receive URL, point any service at it, inspect every request live, and replay it to a local or staging target with automatic retries.",
    status: "shipped",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "BullMQ", "Redis"],
    highlights: [
      "Captures any HTTP method with headers, body and query parameters",
      "Live request feed over Server-Sent Events, no polling",
      "Replay with exponential backoff handled by BullMQ",
    ],
    year: "2026",
  },
  {
    id: "ai-job-search",
    name: "AI Job Search",
    tagline: "Desktop app that ranks jobs against your CV",
    description:
      "Reads skills from a PDF or DOCX resume, searches job listings and scores each one by skill match, location and visa sponsorship. Ships as a single Windows executable.",
    status: "shipped",
    stack: ["Python", "Tkinter", "pandas", "PyInstaller", "GitHub Actions"],
    githubUrl: "https://github.com/MoyosoreCodes/job-search",
    highlights: [
      "Skill extraction from the resume drives the search queries",
      "Scoring that explains why each job ranked where it did",
      "Results previewer with filters, saved exports and one-click apply links",
      "Released as an executable through a GitHub Actions workflow",
    ],
    year: "2025–2026",
  },
  {
    id: "env-kit",
    name: "env-kit",
    tagline: "Type-safe environment variables for Node.js",
    description:
      "A small TypeScript library: define a Zod schema once, get a fully typed config object, and get one clear error listing every missing or invalid variable.",
    status: "shipped",
    stack: ["TypeScript", "Zod", "tsup"],
    highlights: [
      "Output type inferred from the schema",
      "Loads .env without overwriting variables that are already set",
      "Human-readable error that lists every failing key at once",
    ],
    year: "2026",
  },
  {
    id: "dotos",
    name: "DotOS Desktop",
    tagline: "A context-aware floating panel for your desktop",
    description:
      "A lightweight always-on-top panel that surfaces links, clipboard history and shortcuts based on the window you are working in.",
    status: "wip",
    stack: ["Tauri v2", "Rust", "React 19", "TypeScript"],
    githubUrl: "https://github.com/MoyosoreCodes/dotos",
    highlights: [
      "A Rust background task reads the active window and re-sorts the feed by context",
      "Smart clipboard history with type detection",
      "Runs in roughly 30 to 40 MB of memory",
    ],
    year: "2025–2026",
  },

  // ── Professional — Recent ────────────────────────────────────────────────
  {
    id: "school-operations-platform",
    name: "School Operations Platform",
    tagline: "Real-time web and mobile platform for schools",
    description:
      "A multi-tenant platform that schools use for daily operations and parent communication. I worked across the backend, the web portal and the mobile app.",
    status: "professional",
    stack: ["TypeScript", "Express", "PostgreSQL", "Redis", "BullMQ", "Socket.IO", "React", "React Native"],
    highlights: [
      "Simplified a multi-service backend into one modular service",
      "Background jobs for imports, exports and notifications",
      "Real-time updates across web and mobile clients",
      "Automated tests and CI/CD to Kubernetes",
    ],
    year: "2026",
  },
  {
    id: "revenue-platform",
    name: "Revenue and Billing Platform",
    tagline: "Tax filing, billing and payments for public agencies",
    description:
      "A multi-tenant revenue platform covering filing, billing and payment reconciliation.",
    status: "professional",
    stack: ["C#", ".NET 8", "PostgreSQL", "CQRS", "Hangfire", "RabbitMQ", "NATS"],
    highlights: [
      "Filing and assessment workflows with configurable rules",
      "Approval flows driven by a workflow engine",
      "Billing and payment reconciliation",
    ],
    year: "2025–2026",
  },
  {
    id: "payments-account-issuing",
    name: "Account Issuing for Payments",
    tagline: "Reliable third-party banking integration",
    description:
      "Backend work on account opening and identity verification for a payments platform, integrating an external banking provider.",
    status: "professional",
    stack: ["Node.js", "Express", "MongoDB", "MySQL", "Redis"],
    highlights: [
      "Idempotent webhook and retry handling",
      "Queued background verification with recovery of interrupted requests",
      "Clear validation errors and privacy-safe logging",
    ],
    year: "2026",
  },
  {
    id: "marketplace-backend",
    name: "Marketplace Backend",
    tagline: "Bookings and payouts for an online marketplace",
    description:
      "Backend features for a marketplace: booking flows, payouts through a payment provider, and tooling for retrying background work.",
    status: "professional",
    stack: ["NestJS", "MongoDB", "BullMQ", "Elasticsearch", "Next.js"],
    highlights: [
      "Booking lifecycle with reviews, disputes and refunds",
      "Payouts with idempotent retries backed by a ledger",
      "Observable, retryable background jobs",
    ],
    year: "2026",
  },

  // ── Professional — Punch ──────────────────────────────────────────────────
  {
    id: "noireiq",
    name: "NoireIQ",
    tagline: "AI-powered event recommendation assistant",
    description:
      "A conversational backend that provides personalised event recommendations via web chat and two-way SMS. Uses meta-prompting to self-evaluate AI responses for accuracy, link validation, and full conversation history for contextual follow-up.",
    longDescription:
      "NoireIQ is the AI layer powering event discovery for a Black culture events platform. Users can ask in natural language — 'What R&B shows are in Atlanta this weekend?' — and get curated recommendations with venue details and ticket links.\n\nThe hardest part was response quality. LLMs confidently fabricate event details, so I built a meta-prompting self-evaluation loop: after the primary response is generated, a second LLM pass scores it for accuracy, checks that any URLs are real and reachable, and either returns it or triggers a regeneration with tighter constraints.\n\nSMS support via Twilio lets users interact without needing a browser. The two-way conversation is stateful — follow-up messages like 'What about next week?' resolve correctly because the full exchange is stored per user.",
    status: "professional",
    employer: "Punch (contract)",
    stack: ["Express", "TypeScript", "TypeORM", "PostgreSQL", "AI APIs", "Twilio SMS"],
    highlights: [
      "Meta-prompting self-evaluation loop — secondary LLM pass validates response accuracy and URLs",
      "Two-way SMS via Twilio — full conversation history maintained per user",
      "Web search integration surfaces up-to-date event information",
      "Stateful conversation context — follow-up questions resolve correctly",
    ],
    decisions: [
      "Meta-prompting over fine-tuning — faster iteration cycle and no training data required",
      "TypeORM for conversation history — relational model makes per-user context queries straightforward",
      "Twilio over WhatsApp Business API — faster approval process, wider number support",
    ],
    architecture: `sequenceDiagram
  User->>API: message (web or SMS)
  API->>ContextStore: load conversation history
  API->>WebSearch: search for relevant events
  API->>LLM: primary prompt + history + search results
  LLM-->>API: candidate response
  API->>LLM: meta-prompt (validate accuracy + URLs)
  LLM-->>API: quality score
  alt score passes
    API-->>User: response
  else score fails
    API->>LLM: regenerate with tighter constraints
    LLM-->>API: revised response
    API-->>User: revised response
  end
  API->>ContextStore: save exchange`,
    year: "2023–2024",
  },
  {
    id: "zwilt",
    name: "Zwilt",
    tagline: "Enterprise multi-channel communication and CRM platform",
    description:
      "A large-scale GraphQL-first backend powering multi-channel communication — voice, SMS, and email — plus CRM, document processing, and AI-assisted workflows. Built with a companion async processing pipeline for media transcoding, full-text search indexing, and scheduled jobs.",
    longDescription:
      "Zwilt is an enterprise platform that consolidates voice calls, SMS, and email into a single CRM. Think Salesforce telephony + HubSpot in one product, with an AI layer for call summarisation and sentiment analysis.\n\nThe GraphQL API is the single entry point — every feature, including real-time call status updates, is exposed via Apollo subscriptions backed by Redis pub/sub. This meant clients never needed to poll; a single persistent connection handled all live state.\n\nThe async processing pipeline runs alongside the main server: a BullMQ worker cluster handles media transcoding (call recordings to MP3), NLP tasks, PDF parsing for uploaded documents, and Elasticsearch indexing. Jobs are observable in real-time via the same GraphQL subscription layer.",
    status: "professional",
    employer: "Punch (contract)",
    stack: ["Node.js", "Apollo GraphQL", "MongoDB", "Redis", "BullMQ", "Vonage", "Twilio", "Stripe", "Elasticsearch", "AWS S3"],
    highlights: [
      "Multi-channel comms: voice (Vonage/Twilio), SMS, and email in one platform",
      "GraphQL subscriptions via Redis pub/sub — real-time call status with no polling",
      "BullMQ async pipeline: media transcoding, NLP, PDF parsing, Elasticsearch indexing",
      "Stripe billing integration with usage-based metering per channel",
    ],
    decisions: [
      "GraphQL over REST — subscription support was a hard requirement for real-time call status",
      "MongoDB for CRM data — flexible schema accommodates varied contact/deal structures",
      "BullMQ over plain Redis queues — built-in retry, dead-letter, and job event hooks",
      "Elasticsearch for full-text search over Postgres — call transcripts need fuzzy and partial matching",
    ],
    architecture: `flowchart TD
  Client-->|GraphQL query/mutation|ApolloServer
  Client-->|GraphQL subscription|ApolloServer
  ApolloServer-->|pub/sub|Redis
  ApolloServer-->|CRUD|MongoDB[(MongoDB)]
  ApolloServer-->|enqueue jobs|BullMQ
  BullMQ-->|transcode|AWSS3[(AWS S3)]
  BullMQ-->|index|Elasticsearch
  ApolloServer-->|voice|Vonage
  ApolloServer-->|SMS|Twilio
  ApolloServer-->|billing|Stripe`,
    year: "2022–2024",
  },
  {
    id: "fract",
    name: "Fract",
    tagline: "Territory analytics and business mapping platform",
    description:
      "A full-stack platform for creating, analysing, and visualising sales territories using GIS shapefiles and US Census data. Includes HubSpot and Mailchimp integrations, PDF territory reports via Puppeteer, and multi-user collaboration.",
    longDescription:
      "Fract lets sales teams carve up a map into territories and understand the demographic and business potential of each zone. A territory is defined by uploading a GIS shapefile — a standard format from mapping tools like QGIS — which the backend parses, stores as polygon data, and overlays with US Census demographic attributes.\n\nThe Census integration was the most involved piece: I built a pipeline that takes a territory's bounding polygon, queries the Census Bureau API for all census tracts that intersect it, and aggregates population, income, and business density metrics — all returned in a single API response.\n\nPDF reports are generated with Puppeteer: a headless browser renders a special report route with map tiles, charts, and tables, then captures the PDF. This approach guarantees the report matches what users see in the app.",
    status: "professional",
    employer: "Punch (contract)",
    stack: ["Node.js", "Express", "PostgreSQL", "AWS S3", "HubSpot API", "Mailchimp API", "Puppeteer", "Socket.io"],
    highlights: [
      "GIS shapefile ingestion and polygon storage for territory boundary creation",
      "US Census API integration — demographics and business density per territory",
      "Puppeteer PDF report generation — guaranteed visual match with the in-app view",
      "Socket.io for real-time multi-user collaboration on territory maps",
    ],
    decisions: [
      "PostGIS extension for polygon intersection queries — far faster than computing intersections in JavaScript",
      "Puppeteer for PDF over a PDF library — map tiles and chart rendering are too complex for server-side SVG",
      "HubSpot webhook sync — territory assignments update CRM contact records automatically",
    ],
    architecture: `flowchart LR
  Upload[Shapefile Upload]-->|parse polygon|ShapefileParser
  ShapefileParser-->|store|PostgreSQL[(PostGIS)]
  PostgreSQL-->|spatial query|CensusAPI[US Census API]
  CensusAPI-->|demographics|AggregationService
  AggregationService-->|metrics|API
  API-->|render|PuppeteerPDF[Puppeteer PDF]
  API-->|sync|HubSpot
  API-->|real-time|SocketIO`,
    year: "2022–2023",
  },
  {
    id: "etl-systems",
    name: "ETL Systems",
    tagline: "Data processing pipelines across multiple substrates",
    description:
      "A suite of ETL services: a TypeScript/Node.js pipeline with XML parsing, polling, and Google Cloud Storage; a C#/.NET legacy system handling FleetFarm retail data; and an orchestration wrapper unifying multiple sources with cron-based scheduling.",
    longDescription:
      "This was three separate pipelines that needed to co-exist under one orchestration layer. The primary pipeline, written in TypeScript, polls a vendor XML feed on a schedule, parses variable-schema documents, transforms records into a relational model, and loads them into PostgreSQL via Sequelize.\n\nThe legacy C#/.NET pipeline was already in production handling FleetFarm retail data. Rather than rewrite it, I wrapped it with a TypeScript orchestration service that manages job scheduling and health monitoring across both pipelines through a common interface.\n\nCredential management used Google Cloud Secret Manager — no secrets in environment variables or config files. The orchestration layer fetches credentials at runtime and injects them into each pipeline's context.",
    status: "professional",
    employer: "Punch (contract)",
    stack: ["TypeScript", "Node.js", "C#/.NET", "PostgreSQL", "Sequelize", "Google Cloud Storage", "Google Cloud Secret Manager", "node-cron"],
    highlights: [
      "XML-to-relational transformation handling variable and nested schemas",
      "C#/.NET legacy pipeline wrapped in TypeScript orchestration layer",
      "Google Cloud Secret Manager for runtime credential injection — no secrets in config",
      "Unified scheduling interface across heterogeneous pipeline runtimes",
    ],
    decisions: [
      "Wrap the C# pipeline rather than rewrite — no regressions on the existing FleetFarm flow",
      "node-cron for scheduling over a managed queue — pipelines are long-running jobs not task-queue candidates",
      "Sequelize over raw SQL for the load step — ORM migrations keep schema changes auditable",
    ],
    architecture: `flowchart TD
  Scheduler[node-cron Orchestrator]-->TSPipeline[TypeScript Pipeline]
  Scheduler-->CSPipeline[C#/.NET Pipeline]
  TSPipeline-->|poll|VendorXML[Vendor XML Feed]
  VendorXML-->|parse + transform|TSPipeline
  TSPipeline-->|load|PostgreSQL[(PostgreSQL)]
  CSPipeline-->|FleetFarm data|PostgreSQL
  Scheduler-->|fetch secrets|GCSecretManager[GCP Secret Manager]
  TSPipeline-->|store files|GCS[Google Cloud Storage]`,
    year: "2022–2023",
  },

  // ── Professional — Other ─────────────────────────────────────────────────
  {
    id: "restaurant-reservation-api",
    name: "Restaurant Reservation API",
    tagline: "Production-grade booking and availability backend",
    description:
      "A RESTful API for managing restaurant reservations, availability windows, and dining slots. Built with dependency injection for full testability, Zod schema validation on all inputs, structured logging, and Swagger documentation.",
    longDescription:
      "This API powers the booking layer for a restaurant management product. It handles the full lifecycle of a reservation: availability queries, slot creation, booking, modification, cancellation, and confirmation notifications.\n\nEvery service class is injected via Tsyringe, which means controllers are tested with mock services and services are tested with mock repositories — no database needed in the unit test suite. Integration tests spin up a Docker Compose environment with a real PostgreSQL and Redis instance.\n\nAll incoming requests pass through Zod validation at the route level before reaching any business logic. Validation errors are normalised to a consistent error shape so API consumers get predictable failure responses.",
    status: "professional",
    stack: ["TypeScript", "Express", "TypeORM", "PostgreSQL", "Redis", "Zod", "Tsyringe", "Docker", "Swagger"],
    highlights: [
      "Tsyringe dependency injection — every layer is independently unit-testable with mocks",
      "Zod schema validation on all request bodies and query params, normalised error shape",
      "Automated TypeORM migrations run on startup — no manual migration steps in deployment",
      "Swagger UI at /docs — always in sync with code via decorator-driven schema generation",
    ],
    decisions: [
      "Tsyringe over manual DI — decorator-based container integrates cleanly with TypeScript classes",
      "Pino over Winston — significantly faster structured logging with lower memory overhead",
      "Redis for availability caching — slot availability is read-heavy; cache cuts DB load during peak booking hours",
    ],
    architecture: `flowchart LR
  Client-->|HTTP|ExpressRouter
  ExpressRouter-->|Zod validate|Middleware
  Middleware-->|Tsyringe DI|ReservationService
  ReservationService-->|TypeORM|PostgreSQL[(PostgreSQL)]
  ReservationService-->|availability cache|Redis[(Redis)]
  ExpressRouter-->|auto-generated|SwaggerUI[Swagger /docs]`,
    year: "2024",
  },
  {
    id: "job-processing-platform",
    name: "Background Job Processing Platform",
    tagline: "Real-time job orchestration with a live monitoring dashboard",
    description:
      "A background job processing system with a real-time monitoring dashboard. Jobs are submitted and tracked through state transitions — Pending, Running, Completed, Failed — with automatic retry logic and text analysis metrics surfaced in the UI.",
    longDescription:
      "The backend is a C#/.NET API built on Clean Architecture principles: the Domain layer defines the job entity and state machine, the Application layer contains the use cases, the Infrastructure layer owns EF Core and the database, and the API layer is the thin HTTP entry point. Each layer has no knowledge of the one above it.\n\nA .NET BackgroundService runs alongside the API and drives job state progression. It polls for pending jobs, transitions them to Running, simulates work with a configurable delay, and resolves them as Completed or Failed based on a configurable failure probability — useful for testing retry scenarios.\n\nThe React frontend uses TanStack Query with a 2-second polling interval to keep the job list in sync. Framer Motion animates status transitions so users can visually track jobs moving through the pipeline without refreshing.",
    status: "professional",
    stack: ["C#", ".NET", "Clean Architecture", "EF Core", "SQLite", "React 19", "TanStack Query", "TanStack Router", "Framer Motion", "Axios"],
    highlights: [
      "Clean Architecture: Domain, Application, Infrastructure, and API layers — each independently testable",
      ".NET BackgroundService drives job state machine with configurable failure rate for testing",
      "Frontend polls every 2 seconds via TanStack Query; Framer Motion animates state transitions",
      "EF Core auto-creates SQLite database on first run — zero manual setup",
    ],
    decisions: [
      "Clean Architecture over a simple layered approach — makes the domain logic portable and testable in isolation",
      "SQLite via EF Core — eliminates database setup friction; swap to PostgreSQL by changing the connection string",
      "TanStack Query polling over WebSockets — simpler infrastructure for a dashboard where 2s latency is acceptable",
    ],
    architecture: `stateDiagram-v2
  [*] --> Pending: job submitted
  Pending --> Running: BackgroundService pickup
  Running --> Completed: success (~75%)
  Running --> Failed: error (~25%)
  Failed --> Running: retry`,
    year: "2024",
  },
  {
    id: "realtime-engagement-service",
    name: "Real-time Social Engagement Service",
    tagline: "GraphQL subscription service for live social interactions",
    description:
      "A NestJS backend that tracks user interactions — likes and dislikes — on posts and pushes updates to all connected clients instantly via GraphQL subscriptions backed by Redis pub/sub.",
    longDescription:
      "The engagement service is designed to handle high-throughput interaction events without the problems that come from naively updating a single document. Rather than embedding like counts directly inside Post documents (which hits MongoDB's 16 MB document limit at scale and creates write contention under load), each interaction is stored as a separate PostInteraction document that references the Post.\n\nWhen a user likes a post, the mutation opens a MongoDB transaction: it writes the PostInteraction record and atomically updates the likeCount on the Post. A domain event is then emitted, picked up by the subscription resolver, published to Redis, and broadcast to all clients subscribed to that post's engagement stream.\n\nThe mock auth layer (`x-user-id` header with a `@CurrentUser()` decorator) mirrors how a real auth gateway would inject the user principal — swapping in JWT validation requires no changes to the resolver or service layer.",
    status: "professional",
    stack: ["NestJS", "TypeScript", "GraphQL", "MongoDB", "TypeORM", "Redis", "Docker", "Zod"],
    highlights: [
      "GraphQL subscriptions over Redis pub/sub — like/dislike events pushed instantly to all subscribers",
      "Two-collection design (Post + PostInteraction) avoids write contention and MongoDB document size limits",
      "MongoDB transactions guarantee atomic interaction recording + aggregate count updates",
      "Event flow: mutation → domain event → Redis pub/sub → subscription broadcast",
    ],
    decisions: [
      "Referencing over embedding for interactions — embedding interaction arrays causes document bloat and write amplification",
      "Redis pub/sub over in-process EventEmitter — supports horizontal scaling across multiple API instances",
      "MongoDB transactions for atomicity — consistency between the PostInteraction record and Post.likeCount is a hard requirement",
    ],
    architecture: `sequenceDiagram
  Client->>GraphQL API: mutation likePost(postId)
  GraphQL API->>MongoDB: transaction begin
  MongoDB-->>GraphQL API: write PostInteraction
  MongoDB-->>GraphQL API: inc Post.likeCount
  GraphQL API->>EventBus: emit LikeEvent
  EventBus->>Redis: publish to post:{id} channel
  Redis-->>Subscription Resolver: broadcast
  Subscription Resolver-->>All Subscribers: likeCount updated`,
    year: "2024",
  },
  {
    id: "lendville",
    name: "Lendville",
    tagline: "Fintech lending platform with customer and admin portals",
    description:
      "A multi-application lending platform: a customer-facing Nuxt 3 website and a Vue 3 admin dashboard backed by a Node.js/Express API. Includes Bull job queues, Passport authentication, CSV/Excel import-export, and Swagger documentation.",
    longDescription:
      "Lendville is a fintech product that lets users apply for salary advance loans and manages the full loan lifecycle — application, approval, disbursement, repayment, and reconciliation.\n\nThe platform is three applications sharing one API: the public-facing Nuxt 3 site where borrowers apply, the Vue 3 admin dashboard where loan officers review and process applications, and the Express API that serves both. Bull queues handle the async work: credit checks, disbursement webhooks, repayment reminders, and statement generation.\n\nThe admin dashboard's bulk import/export feature was a key operational requirement — loan officers needed to load large batches of employer payroll data as Excel files and export reconciliation reports. I used ExcelJS for both read and write paths so the same schema definition drives both operations.",
    status: "professional",
    liveUrl: "https://lendville.ng",
    stack: ["Nuxt 3", "Vue 3", "Node.js", "Express", "MySQL", "Sequelize", "Bull", "Passport", "ExcelJS", "Tailwind CSS", "Swagger"],
    highlights: [
      "Customer portal (Nuxt 3) and admin dashboard (Vue 3) as separate applications on one API",
      "Bull job queues for credit checks, disbursements, repayment reminders, and statement generation",
      "Excel/CSV import-export for bulk payroll data and reconciliation reports via ExcelJS",
      "Passport JWT + local auth with session management",
    ],
    decisions: [
      "Nuxt 3 for the customer portal — SSR improves SEO for the loan product landing pages",
      "Bull over raw Redis queues — retry and delay scheduling are needed for repayment reminder jobs",
      "ExcelJS for both import and export — one schema definition drives both read and write paths",
    ],
    architecture: `flowchart TD
  CustomerPortal[Nuxt 3 Portal]-->|REST|ExpressAPI
  AdminDashboard[Vue 3 Admin]-->|REST|ExpressAPI
  ExpressAPI-->|Passport JWT|AuthLayer
  ExpressAPI-->|Sequelize|MySQL[(MySQL)]
  ExpressAPI-->|enqueue|BullQueues[Bull Queues]
  BullQueues-->|credit check|CreditService
  BullQueues-->|notifications|Mailer
  BullQueues-->|repayment|ScheduledJobs`,
    year: "2023",
  },
];
