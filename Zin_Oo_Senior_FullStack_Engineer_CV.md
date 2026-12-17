# Zin Oo

**Senior Full-Stack & Applied AI Engineer · Solo 0-to-1 Builder**  
Yangon, Myanmar · Open to Remote & Freelance (Worldwide / EMEA & US-East Overlap)  
[zinoo.dev@gmail.com](mailto:zinoo.dev@gmail.com) · [zinoo.pro](https://zinoo.pro) · [linkedin.com/in/zinoo-dev](https://www.linkedin.com/in/zinoo-dev/) · [github.com/zinoo-dez](https://github.com/zinoo-dez)

---

## Summary

Independent Senior Full-Stack & Applied AI Engineer with 8+ years of experience taking software from architecture to live production solo. Delivered 5 live AI/systems products and 6+ freelance SaaS/marketplace platforms — spanning Hybrid RAG (pgvector HNSW + BM25 RRF), bilingual Vision OCR, MCP/HITL workflows, multi-tenant ERP/POS, and cross-platform Rust/TypeScript apps.

## Core Skills

- **AI & LLMs:** Hybrid RAG (pgvector HNSW, BM25 RRF), Cross-Encoder Reranking, Redis Semantic Cache, Multi-LLM Failover (Gemini, Claude, GPT-4o), MCP / HITL Workflows, Zod/XML Structured Outputs, Bilingual OCR, PII Redaction, Local/Air-Gap LLMs, LangSmith
- **Languages & Frontend:** TypeScript, JavaScript, Rust, PHP 8, SQL, React 19, Next.js 15/16 (App Router, RSC, PWA), Tailwind CSS, TanStack Query, Zustand
- **Backend & Systems:** Node.js, NestJS, Laravel 11, Tauri v2, gRPC/Protobuf, GraphQL, BullMQ, WebSockets, REST APIs, Multi-Tenant RBAC, Stripe / PayPal / KPay Webhooks
- **Data, Cloud & Delivery:** PostgreSQL, MySQL 8 (Partitioning), SQLite, Redis, Elasticsearch, AWS, Docker, Kubernetes, Vercel, GitHub Actions CI/CD, Vitest, PHPUnit, AI-Assisted Solo 0-to-1 & Freelance Delivery

## Experience

### Senior Full-Stack Software Engineer · WTC Technology
_2023 – Present · Yangon, Myanmar_
- Architected multi-tenant ERP, POS, and hospitality platforms (Next.js, TypeScript, Laravel 11, MySQL 8, Redis) with strict ACID locking across distributed warehouses.
- Cut financial reporting query latency by >79% (120ms to <25ms) across 500K+ monthly ledger vouchers via MySQL 8 fiscal range partitioning and Redis caching.
- Built real-time multi-counter POS table sync (<100ms) using WebSockets, Redis Pub/Sub, and offline IndexedDB queuing with 0% billing downtime.
- Automated Docker, GitHub Actions CI/CD, and PHPUnit/Vitest integration suites, increasing production release velocity by 40%.

### Senior Full-Stack Consultant · Independent Practice (Freelance)
_2022 – 2023 · Remote_
- Scoped, architected, and delivered 6+ production SaaS and marketplace platforms solo across Next.js, NestJS, and Laravel, owning database schemas, APIs, UI, and AWS/Vercel deployments.
- Diagnosed and fixed client production bottlenecks, cutting p95 API latency by 55% via composite SQL indexing, N+1 query elimination, and Redis read-through caching.
- Integrated Stripe, PayPal, and regional mobile payment gateways with idempotent webhooks; remediated OWASP Top 10 vulnerabilities with automated regression tests.

### Software Developer & Technical Instructor · AIMT Institute
_2020 – 2022 · Yangon, Myanmar_
- Led backend engineering for multi-vendor e-commerce, cloud POS, and LMS platforms serving 5,000+ active users with pessimistic inventory locking.
- Mentored 150+ developers in TypeScript, PHP, relational modeling, REST API design, and unit testing.

### Web Developer · Fairway Technology
_2018 – 2020 · Yangon, Myanmar_
- Built hospital management, recruitment, and real estate platforms (PHP, JavaScript, MySQL) achieving 90+ PageSpeed Core Web Vitals and hardened Linux/Nginx deployments.

## Selected Solo Projects (Built & Shipped End-to-End)

### VeriKnow — Enterprise Hybrid RAG Platform
_2025 – Present · [knowledgehelper.vercel.app](https://knowledgehelper.vercel.app)_  
_Next.js 15, NestJS, TypeScript, PostgreSQL pgvector (HNSW), BM25 RRF (k=60), Redis, MCP / HITL, LangSmith_
- Solo-architected a multi-tenant 3-tier AI platform (OKF fast path, pgvector HNSW + BM25 RRF k=60 hybrid search, MCP/HITL review) with cross-encoder reranking, Zod/XML-enforced clickable page citations, and bilingual Myanmar syllable chunking.
- Cut repeat-query latency to <800ms via Redis semantic caching (>0.96 cosine), backed by 3-LLM circuit-breaker failover (Gemini, Claude, GPT-4o + BYOK), PII/secret redaction (DataSanitizerService), Clerk RBAC org-ID isolation, and Slack/Notion/Drive sync.

### AI Examiner — Bilingual OCR & Rubric Exam Grader
_2025 – Present · [exam-mm.com](https://exam-mm.com)_  
_Next.js PWA, TypeScript, Bilingual Handwriting OCR, Rubric LLM Grading, HITL Copilot, IndexedDB_
- Solo-built a multi-tenant grading PWA processing 10,000+ scripts/batch at 99.9% SLA, cutting teacher grading time by 70–80% (10x faster) across MCQs, short answers, and essays with confidence scores, reasoning, and a side-by-side HITL Teacher Review Copilot.
- Added offline mobile scanning (auto-crop, <200KB/page), learning-gap heatmaps, bulk PDF report cards, SSO/SAML, BYOK, and air-gapped on-premise local LLM deployment.

### AI Writer Studio — Multimodal Generative AI SaaS
_2025 – Present · [ai-mm.vercel.app](https://ai-mm.vercel.app)_  
_Next.js PWA, TypeScript, Burmese NLP, PNG/SVG Banner Studio, REST API & Webhooks, KPay / Wave / AYA Pay_
- Solo-built a zero-prompt Myanmar marketing AI studio with 5 workflows (ad copy, 30s video scripts, 6-style PNG/SVG banners, product reviews, strategy planner), Brand Tone Memory, and multi-format batch export (ZIP/PDF/HTML/Markdown/PNG/SVG).
- Engineered an interactive zero-auth demo simulator, agency REST API & webhooks, team seats, and cardless local KPay/Wave/AYA Pay pay-as-you-go billing.

### Blob — Cross-Platform Music Player & Audio Studio
_2025 – Present · [blob-downloads.netlify.app](https://blob-downloads.netlify.app/) · [blob-music.vercel.app](https://blob-music.vercel.app) · [GitHub](https://github.com/zinoo-dez/resonance)_  
_Tauri v2, Rust, React 19, TypeScript, SQLite (rusqlite), Symphonia, CPAL, RustFFT_
- Solo-built (AI-assisted workflow) a cross-platform music player with a Rust-native DSP pipeline: multi-format decoding (`symphonia`), hot-switchable outputs (`cpal`), 10-band biquad EQ, pitch-preserving WSOLA speed (0.5x–2.0x), EBU R128 loudness (-18 LUFS), gapless/crossfade playback, and a 2048-pt FFT visualizer.
- Engineered SQLite library indexing (`rusqlite`, `lofty`, `notify`), Karaoke Studio with YIN pitch guide and pre-save Float32 vocal mixing deck, plus GitHub Actions CI (`cargo clippy`, `cargo test`, Vitest) shipping v3.6.0 releases across macOS, Windows, Linux, Android, iOS, and Web PWA.

## Additional Systems & AI Engineering

- **Abc AI** ([ai-abc.vercel.app](https://ai-abc.vercel.app)): Authored and built a bilingual production AI engineering guide (8 modules, 31 deep topics: QLoRA, DPO, Hybrid RAG, GraphRAG, LangGraph agents, guardrails, vLLM/local inference) with Next.js 16 SSG, strict TypeScript, and Mermaid diagrams.
- **ShopPulse:** 14-service NestJS e-commerce engine over gRPC/Protobuf (70% lower payload overhead vs REST), BullMQ Saga checkouts, and Elasticsearch (<18ms faceted search).
- **GoStep** ([gostep.vercel.app](https://gostep.vercel.app)): Interactive distributed systems simulators deployed on Vercel Edge (<45ms global TTFB).

## Languages

English: Professional Working Proficiency (Async & Live Remote) · Burmese: Native
