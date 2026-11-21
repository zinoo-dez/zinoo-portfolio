# ZIN OO

**Senior Full-Stack & AI Engineer — Production RAG, LLM Systems & Distributed SaaS**  
Yangon, Myanmar • Open to Remote (Worldwide / EMEA & US-East Overlap)  
Email: [zinoo.dev@gmail.com](mailto:zinoo.dev@gmail.com) | LinkedIn: [linkedin.com/in/zin-oo-609889238](https://www.linkedin.com/in/zin-oo-609889238/) | GitHub: [github.com/zinoo-dez](https://github.com/zinoo-dez) | Portfolio: [zinoo.pro](https://zinoo.pro)

---

## PROFESSIONAL SUMMARY

Self-directed **Senior Full-Stack & Applied AI Engineer** with **8+ years** shipping production **Hybrid RAG platforms**, **bilingual Vision OCR grading systems**, **multimodal generative SaaS**, and high-concurrency enterprise ERP/microservices. Proven track record architecting multi-tenant **PostgreSQL pgvector + BM25 RRF** retrieval pipelines, sub-800ms **Redis semantic vector caches**, **3-LLM circuit-breaker failover (Gemini 2.0, Claude 3.5, GPT-4o)**, and strict TypeScript/Laravel/NestJS systems scaling to **500K+ monthly ledger vouchers** and **10,000+ exam paper batches**. Experienced leading architecture, automated testing, CI/CD, and developer mentoring in remote-first workflows.

---

## TECHNICAL SKILLS

- **AI & LLM Engineering:** Hybrid RAG (PostgreSQL pgvector + BM25/tsvector RRF), Cross-Encoder Re-Ranking, Redis Semantic Vector Cache, Multi-LLM Failover (Gemini 2.0 Flash, Claude 3.5 Sonnet, GPT-4o), Structured Outputs (Zod / XML Boundaries), Bilingual Handwriting OCR, HITL Copilots, PII Redaction, LangSmith Observability, On-Premise Local LLM Deployment
- **Languages & Frontend:** TypeScript (Strict), JavaScript (ES6+), PHP 8.x, SQL, React, Next.js 15 & 16 (App Router, RSC, PWA), Tailwind CSS, TanStack Query, Zustand, Inertia.js
- **Backend & Distributed Systems:** Node.js, NestJS, Laravel 11, REST APIs, gRPC & Protocol Buffers, GraphQL, BullMQ (Saga Pattern), WebSockets (Redis Pub/Sub), Clerk RBAC, Multi-Tenant Isolation
- **Data, Cloud & Quality:** PostgreSQL (pgvector), MySQL 8 (Range Partitioning), MongoDB, Redis, Elasticsearch, IndexedDB, AWS (EC2, S3, RDS), Vercel Edge, Docker, Kubernetes, GitHub Actions CI/CD, Vitest/Jest, Playwright, PHPUnit, OWASP Top 10 Hardening

---

## SELECTED PRODUCTION AI SYSTEMS (END-TO-END SHIPPED)

### **VeriKnow — Citation-Verified Enterprise Hybrid RAG Platform** ([knowledgehelper.vercel.app](https://knowledgehelper.vercel.app))
_2025 – Present | Next.js, TypeScript, PostgreSQL pgvector + BM25 RRF, Redis Semantic Cache, Gemini 2.0 / Claude 3.5 / GPT-4o, Clerk RBAC, LangSmith_

- Architected a multi-tenant Hybrid RAG retrieval engine merging dense **pgvector** embeddings and sparse **tsvector BM25** via Reciprocal Rank Fusion + cross-encoder re-ranking, eliminating hallucinations with Zod/XML-enforced clickable page citations and bilingual Myanmar syllable chunking.
- Cut repeat-query inference cost and latency to **<800ms** via a **Redis semantic vector cache (>0.96 cosine)**, backed by a **3-LLM circuit-breaker failover**, automated PII/secret redaction (`DataSanitizerService`), Slack/Notion/Drive sync, and LangSmith telemetry.

### **AI Examiner — Multi-Tenant Bilingual OCR & Rubric Exam Grader** ([exam-mm.com](https://exam-mm.com))
_2025 – Present | Next.js PWA, TypeScript, Bilingual Handwriting OCR, Rubric LLM Grading, HITL Teacher Copilot, IndexedDB, Air-Gap Local LLM_

- Engineered a high-throughput exam grading PWA processing **10,000+ scripts/batch** at **99.9% SLA**, reducing teacher grading time by **70–80% (10× faster)** through Myanmar/English handwriting OCR, rubric-grounded LLM scoring, and a 1-click Human-in-the-Loop override copilot with immutable audit logs.
- Built offline-resilient mobile scanning compressing pages to **<200KB** for low-connectivity regions, automated class learning-gap heatmaps, bulk branded PDF report cards, and air-gapped on-premise LLM deployment mode for examination boards.

### **AI Writer Studio — Multimodal Ad Copy, Video Script & Banner AI** ([ai-mm.vercel.app](https://ai-mm.vercel.app))
_2025 – Present | Next.js PWA, TypeScript, Colloquial Burmese NLP Pipelines, PNG/SVG Banner Studio, KPay / Wave / AYA Pay_

- Shipped 5 zero-prompt generative workflows producing colloquial Burmese PAS/AIDA ad copy, 30s viral TikTok scripts with 3-second retention hooks, and simultaneous PNG/SVG ad banners—paired with a zero-auth vertical simulator and cardless local fintech pay-as-you-go billing (from 5,000 Ks).

---

## PROFESSIONAL EXPERIENCE

### **SENIOR FULL-STACK SOFTWARE ENGINEER** | WTC Technology
_2023 – Present | Yangon, Myanmar • Enterprise ERP, POS & Hospitality Platforms_

- Architected multi-tenant Enterprise ERP, POS, Hotel, and Billiards Venue platforms using **Next.js 15, TypeScript, Laravel 11, MySQL 8, and Redis**, enforcing strict ACID row-level locking across distributed warehouses.
- Slashed financial reporting query latency by **>79% (120ms → <25ms)** across **500K+ monthly general ledger vouchers** via fiscal range partitioning in MySQL 8 and multi-tier Redis caching.
- Engineered real-time multi-counter POS table sync with **<100ms latency** using WebSockets + Redis Pub/Sub, plus offline IndexedDB queuing and ESC/POS thermal printing guaranteeing **0% billing downtime** during outages.
- Automated Docker containerization, GitHub Actions CI/CD, and integration test suites (PHPUnit/Vitest), accelerating production release velocity by **40%** while lowering post-release regressions.

### **SENIOR FULL-STACK CONSULTANT** | Independent Practice
_2022 – 2023 | Remote • Startups & SMB Clients (Southeast Asia & Global)_

- Delivered **6+ production SaaS and marketplace platforms** end-to-end across Next.js, React, NestJS, and Laravel, owning system architecture, schema design, and AWS/Vercel deployments autonomously.
- Reduced p95 API response times by **55%** on high-traffic client storefronts via composite SQL indexing, N+1 query elimination, and Redis read-through caching.
- Integrated Stripe, PayPal, and regional mobile payment gateways with idempotent webhook verification and remediated **OWASP Top 10** vulnerabilities verified through automated API regression tests.

### **SOFTWARE DEVELOPER & TECHNICAL INSTRUCTOR** | AIMT Institute
_2020 – 2022 | Yangon, Myanmar_

- Led backend engineering for Multi-Vendor E-Commerce, cloud POS, and LMS platforms serving **5,000+ active users**, implementing pessimistic transaction locks that eliminated duplicate inventory deduction during flash sales.
- Mentored **150+ developers** in TypeScript/PHP, relational data modeling, REST API design, Git code reviews, and unit testing practices, guiding capstone teams to production deployment.

### **WEB DEVELOPER** | Fairway Technology
_2018 – 2020 | Yangon, Myanmar_

- Built Hospital Management, Recruitment, and Real Estate web platforms with PHP, JavaScript, and MySQL, achieving **90+ Google PageSpeed Core Web Vitals** via custom lightweight architectures and hardening Linux/Nginx servers with automated encrypted backups and SSL/TLS.

---

## SELECTED DISTRIBUTED SYSTEMS & OPEN-ACCESS TOOLS

- **ShopPulse (14-Service Microservices E-Commerce Engine):** Orchestrated 14 NestJS microservices over binary gRPC/Protobuf (**70% lower payload overhead** vs REST), BullMQ Saga compensating checkouts, and an Elasticsearch cluster returning faceted search under **18ms**.
- **Abc AI & Developer Engineering Suite** ([ai-abc.vercel.app](https://ai-abc.vercel.app) • [gostep.vercel.app](https://gostep.vercel.app)): Open-access LLMOps & distributed systems simulators (QLoRA math, multi-agent DAGs, sharding, gRPC/GraphQL playgrounds) deployed on Vercel Edge (**<45ms global TTFB**).

---

## LANGUAGES

- **English:** Professional Working Proficiency (Async & Live Remote Collaboration)
- **Burmese:** Native
