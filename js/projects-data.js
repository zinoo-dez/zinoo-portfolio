/**
 * ============================================================================
 * ZIN OO PORTFOLIO - CENTRALIZED PROJECTS KNOWLEDGE BASE & SPECS
 * Contains detailed architectural, technical advantages, and UI/UX specs
 * for all 13 featured AI & Full-Stack engineering projects.
 * ============================================================================
 */

const PROJECTS_DATA = {
  "veriknow": {
    id: "veriknow",
    title: "VeriKnow — Citation-Verified Enterprise Hybrid RAG Platform",
    subtitle: "Multi-Tenant Knowledge Assistant with PostgreSQL pgvector RRF Hybrid Search, Redis Semantic Cache & 3-LLM Circuit Breaker Failover",
    category: "ai",
    categoryLabel: "Production AI & Enterprise Hybrid RAG",
    badge: "AI Flagship",
    image: "images/project_veriknow.png",
    demoUrl: "https://knowledgehelper.vercel.app/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2025 - 2026",
    role: "Creator & Lead AI Systems Engineer",
    overview: "A production-grade, multi-tenant enterprise documentation and knowledge assistant designed to eliminate LLM hallucinations. Powered by PostgreSQL pgvector hybrid retrieval (dense embeddings + sparse BM25/tsvector via Reciprocal Rank Fusion), cross-encoder re-ranking, strict XML/Zod citation synthesis, automated PII redaction, and multi-provider LLM circuit-breaker failover across Gemini 2.0 Flash, Claude 3.5 Sonnet, and GPT-4o.",
    problem: "Enterprise teams waste hours searching fragmented Slack threads, Notion wikis, and PDFs—while generic LLM chatbots hallucinate internal policy numbers, leak secrets/PII across tenants, or stall when a single LLM provider rate-limits.",
    outcome: "Delivered citation-verified answers with clickable handbook excerpts, <800ms Redis semantic cache hits (>0.96 cosine), zero cross-tenant leakage via Org-ID Clerk RBAC, and uninterrupted 3-LLM failover.",
    demoAccess: "Live interactive docs & architecture walkthrough available at knowledgehelper.vercel.app/docs. Workspace sign-in uses Clerk RBAC; live guided walkthrough available on request.",
    architectureFlow: [
      { step: "01 • Security", name: "Clerk RBAC + PII Redactor", detail: "Org-ID scoping & DataSanitizerService strip secrets/PII pre-inference" },
      { step: "02 • Fast Path", name: "Redis Semantic Cache", detail: ">0.96 cosine similarity returns verified answers in <800ms at $0 token cost" },
      { step: "03 • Retrieval", name: "pgvector + BM25 RRF", detail: "Hybrid dense + sparse tsvector fusion followed by cross-encoder re-ranking" },
      { step: "04 • Synthesis", name: "3-LLM Failover + Zod", detail: "Gemini 2.0 → Claude 3.5 → GPT-4o circuit breaker with strict XML citations" }
    ],
    keyDecisions: [
      { choice: "PostgreSQL pgvector + tsvector RRF over standalone vector DB", rationale: "Keeps strict Org-ID multi-tenant RBAC joins, ACID consistency, and BM25 exact policy-code recall inside one database—eliminating vector/SQL sync drift and extra infra cost." },
      { choice: "Redis Semantic Cache + 3-LLM Circuit Breaker over single-provider calls", rationale: "Slashes repeat FAQ token spend and latency under 800ms while guaranteeing uptime when Gemini or OpenAI experiences regional throttling." }
    ],

    metrics: [
      { label: "Cache Latency", value: "< 800ms", desc: "Redis semantic cache (>0.96 cosine)" },
      { label: "LLM Failover", value: "3 Models", desc: "Gemini 2.0 → Claude 3.5 → GPT-4o" },
      { label: "Grounding", value: "100% Cited", desc: "Exact page & clickable source drawer" },
      { label: "Tenant Security", value: "Org-ID + PII", desc: "Clerk RBAC & automated redaction" }
    ],

    techStack: {
      ai: ["Gemini 2.0 Flash", "Claude 3.5 Sonnet & GPT-4o Failover", "Hybrid Search (pgvector + BM25 RRF)", "Cross-Encoder Re-Ranking", "Zod Structured Synthesis", "Bilingual Myanmar Syllable Chunking (။ / ၊)"],
      frontend: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Bilingual EN / MM Interface", "Interactive Citation Drawers"],
      backend: ["Next.js Route Handlers", "Clerk RBAC Multi-Tenant Auth", "DataSanitizerService (PII Redaction)", "Omnichannel Sync (Slack, Notion, Drive)"],
      database: ["PostgreSQL + pgvector", "PostgreSQL tsvector (BM25)", "Redis Semantic Vector Cache"],
      devops: ["LangSmith Observability", "Token Budget Meters", "Knowledge Gap Triage Analytics", "Vercel Edge Platform"],
      architecture: ["Reciprocal Rank Fusion (RRF)", "3-LLM Circuit Breaker Pattern", "Strict XML Prompt Boundaries", "Org-ID Vector & Cache Partitioning", "Zero Model Training Compliance"]
    },

    technicalAdvantages: [
      {
        title: "Hybrid Retrieval with Reciprocal Rank Fusion (RRF) & Cross-Encoder Re-Ranking",
        desc: "Merges dense PostgreSQL pgvector semantic embeddings with sparse BM25/tsvector keyword matching via RRF, followed by cross-encoder re-ranking to maximize recall on exact policy codes, acronyms, and conceptual queries alike.",
        icon: "las la-search-plus"
      },
      {
        title: "Sub-800ms Redis Semantic Vector Cache & 3-LLM Circuit Breaker",
        desc: "Frequent enterprise questions hit a Redis semantic cache (>0.96 cosine similarity) in under 800ms at zero token cost. On cache misses, an automated circuit breaker routes Gemini 2.0 Flash primary requests with seamless failover to Claude 3.5 Sonnet or GPT-4o.",
        icon: "las la-bolt"
      },
      {
        title: "Strict Multi-Tenant Isolation & Automated PII Redaction Gateway",
        desc: "Enforces Org-ID scoping on every SQL query, vector index scan, and cache partition via Clerk RBAC, while DataSanitizerService strips AWS secrets, private tokens, credit cards, and employee PII before storage or LLM inference.",
        icon: "las la-user-shield"
      },
      {
        title: "Bilingual Myanmar/English Chunking & Full-Spectrum LangSmith Observability",
        desc: "Custom punctuation-aware syllable chunking (။ / ၊) preserves Burmese semantic boundaries for cross-lingual citation grounding, backed by LangSmith tracing, token budget meters, latency histograms, and knowledge gap triage.",
        icon: "las la-chart-line"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Clickable Inline Citation Pills & Source Verification Drawer",
        desc: "Every factual claim renders inline numbered citations ([1], [2]) that open the exact source handbook excerpt and page number, enabling instant human verification without leaving the chat.",
        icon: "las la-check-double"
      },
      {
        title: "Live Bilingual English & Myanmar Workspace Toggle",
        desc: "One-click switching between English and Burmese UI and cross-lingual querying lets international and local teams search shared English policies in Burmese (and vice versa).",
        icon: "las la-language"
      },
      {
        title: "Admin Analytics, Document Ingestion & Knowledge Gap Console",
        desc: "Dedicated Admin Console surfaces live Slack/Notion/Google Drive sync status, token consumption meters, user feedback ratios, and unanswered question queues.",
        icon: "las la-tachometer-alt"
      },
      {
        title: "Transparent Model & Grounding Trust Indicators",
        desc: "Displays active model status, citation count badges, and strict refusal guardrails when internal documentation lacks supporting evidence.",
        icon: "las la-shield-alt"
      }
    ],

    keyModules: [
      { name: "Security Gateway & PII Redaction Engine", desc: "Clerk RBAC verification and DataSanitizerService scrubbing secrets and PII pre-inference." },
      { name: "PostgreSQL pgvector + BM25 Hybrid Search", desc: "Reciprocal Rank Fusion retrieval with cross-encoder re-ranking and Org-ID tenant scoping." },
      { name: "Redis Semantic Cache & 3-LLM Router", desc: "Cosine-similarity caching (>0.96) plus automated Gemini → Claude → GPT-4o failover." },
      { name: "Omnichannel Knowledge Connectors", desc: "Automated ingestion and continuous sync for Notion workspaces, Slack channels, and Google Drive." },
      { name: "Citation-Verified XML/Zod Synthesizer", desc: "Enforces strict structured JSON/XML grounding with clickable handbook page references." },
      { name: "LangSmith Observability & Gap Triage", desc: "Tracks latency distributions, token budgets, feedback ratios, and unaddressed policy gaps." }
    ]
  },

  "exam-mm": {
    id: "exam-mm",
    title: "AI Examiner — Multi-Tenant AI Exam Grading & Bilingual OCR Platform",
    subtitle: "Handwriting OCR, Rubric-Grounded LLM Evaluation & Human-in-the-Loop Teacher Copilot for Schools & Examination Boards",
    category: "ai",
    categoryLabel: "Production AI EdTech & Vision OCR",
    badge: "AI Flagship",
    image: "images/project_exam_mm.png",
    demoUrl: "https://exam-mm.com/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2025 - 2026",
    role: "Creator & Lead AI / Full-Stack Architect",
    overview: "A multi-tenant AI exam grading and assessment PWA engineered for Myanmar schools, tuition centers, and state examination boards. Combines bilingual Myanmar & English handwriting OCR, rubric-grounded LLM evaluation with explainable reasoning, a human-in-the-loop teacher review copilot, offline-capable mobile scanning (<200KB compressed per page), batch processing for 10,000+ scripts, and air-gapped on-premise local LLM deployment support.",
    problem: "Teachers spend days manually marking stacks of handwritten Burmese & English exam scripts with inconsistent rubric application, while schools in low-connectivity areas cannot upload heavy multi-megabyte scans reliably.",
    outcome: "Cut grading turnaround by 70–80% (10× faster) across 10,000+ script batches at 99.9% SLA, while keeping educators in full control via 1-click overrides, audit logs, and <200KB offline mobile scans.",
    demoAccess: "Interactive bilingual showcase & sample grading preview available live at exam-mm.com. Air-gapped local LLM & school admin walkthrough available on request.",
    architectureFlow: [
      { step: "01 • Capture", name: "Offline Mobile PWA", detail: "Auto-crops camera scripts & compresses <200KB/page into IndexedDB sync queue" },
      { step: "02 • Vision", name: "Bilingual OCR Pipeline", detail: "Extracts handwritten Myanmar & English MCQs, definitions, and essays" },
      { step: "03 • Grading", name: "Rubric LLM Evaluator", detail: "Matches curriculum rubric keywords with calibrated confidence & mark rationale" },
      { step: "04 • Oversight", name: "HITL Copilot & PDFs", detail: "1-click teacher override audit logs, difficulty heatmaps & bulk PDF report cards" }
    ],
    keyDecisions: [
      { choice: "Human-in-the-Loop Copilot + Confidence Scoring over blind auto-grading", rationale: "High-stakes exams require accountability; surfacing low-confidence answers side-by-side with scanned scripts builds institutional trust and full auditability." },
      { choice: "Client-side PWA Compression (<200KB) + Air-Gap Local LLM Option", rationale: "Ensures reliable batch uploads over 3G/intermittent mobile data while satisfying strict data-sovereignty policies for state examination boards." }
    ],

    metrics: [
      { label: "Grading Speed", value: "10× Faster", desc: "70–80% teacher grading time saved" },
      { label: "Batch Scale", value: "10,000+", desc: "Exam papers processed per batch" },
      { label: "Offline Capture", value: "< 200KB", desc: "Auto-cropped & compressed per page" },
      { label: "Reliability", value: "99.9% SLA", desc: "Multi-tenant + air-gap local LLM" }
    ],

    techStack: {
      ai: ["Bilingual Handwriting OCR (Myanmar & English)", "Rubric-Grounded LLM Grading Engine", "Keyword & Confidence Scoring", "Human-in-the-Loop (HITL) Copilot", "On-Premise Air-Gap Local LLM Mode"],
      frontend: ["Next.js (App Router)", "TypeScript", "Progressive Web App (PWA)", "Client-Side Camera Auto-Crop & Compression", "Bilingual EN / MM UI"],
      backend: ["Multi-Tenant SaaS API", "High-Throughput Batch Queue Pipeline", "Bulk Branded PDF Report Card Engine", "Immutable Grade Override Audit Logs"],
      database: ["Tenant-Isolated Relational Storage", "Offline IndexedDB Sync Queue", "Compressed Script Object Storage"],
      architecture: ["Offline-First Mobile Capture", "Human-in-the-Loop Verification", "Deterministic Rubric Prompting", "Air-Gap On-Premise Deployment", "SSO & Dedicated DB Isolation"]
    },

    technicalAdvantages: [
      {
        title: "Bilingual Myanmar & English Handwriting OCR Extraction",
        desc: "Processes scanned physical student answer sheets across MCQs, short definitions, and subjective essays in both Burmese and English scripts with calibrated extraction confidence scores.",
        icon: "las la-eye"
      },
      {
        title: "Rubric-Grounded AI Evaluation with Transparent Reasoning",
        desc: "Evaluates extracted answers against official Myanmar standard curriculum rubrics, highlighting matched required keywords and generating concise mark-by-mark justification for every score.",
        icon: "las la-brain"
      },
      {
        title: "Offline-Resilient Mobile PWA Scanning (< 200KB/Page)",
        desc: "Allows teachers in low-connectivity tuition centers to scan scripts with any phone camera, auto-cropping and compressing pages under 200KB locally before reliably syncing batches once back online.",
        icon: "las la-mobile-alt"
      },
      {
        title: "Enterprise Multi-Tenancy & Air-Gap On-Premise Local LLM Support",
        desc: "Scales from 100 pages/month starter tiers to 10,000+ script institutional batches with dedicated database isolation, SSO, and air-gapped local LLM deployment options for state examination boards.",
        icon: "las la-university"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Side-by-Side Teacher Review Copilot & 1-Click Override",
        desc: "Displays the scanned student script alongside OCR text, matched keywords, AI confidence score (e.g., 94.2%), and rubric reasoning—letting teachers confirm or override grades in 1 click with full audit trails.",
        icon: "las la-columns"
      },
      {
        title: "Question Difficulty Heatmaps & Learning Gap Analytics",
        desc: "Automatically aggregates pass/fail distributions and per-question failure clusters so educators can spot cohort-wide misconceptions immediately after grading.",
        icon: "las la-chart-bar"
      },
      {
        title: "Instant Bulk Branded PDF Report Cards",
        desc: "Generates print-ready report cards stamped with custom school crests and official Myanmar Board grading scales for entire classes in seconds.",
        icon: "las la-file-pdf"
      },
      {
        title: "Zero-Friction Bilingual Educator Interface",
        desc: "Seamless English and Burmese interface toggle with clean visual hierarchy tailored for both desktop exam administrators and mobile tuition teachers.",
        icon: "las la-globe"
      }
    ],

    keyModules: [
      { name: "Offline Mobile Script Scanner (PWA)", desc: "Phone camera auto-crop, <200KB page compression, and resilient background upload sync." },
      { name: "Bilingual Handwriting OCR Pipeline", desc: "Extracts handwritten Myanmar & English answers across MCQs, definitions, and essays." },
      { name: "AI Rubric Evaluator & Confidence Engine", desc: "Scores against official curriculum rubrics with keyword checks and explainable reasoning." },
      { name: "Teacher Review Copilot & Audit Trail", desc: "Side-by-side human-in-the-loop inspection with 1-click overrides and immutable logs." },
      { name: "Class Analytics & Bulk PDF Reports", desc: "Pass/fail telemetry, question difficulty heatmaps, and branded Myanmar Board report cards." }
    ]
  },

  "ai-writer-studio": {
    id: "ai-writer-studio",
    title: "AI Writer Studio — Multimodal Myanmar SME & Creator AI Studio",
    subtitle: "2-in-1 Localized Generative AI Platform for Conversion Ad Copy, Viral TikTok Scripts & Ready-to-Post Ad Banners",
    category: "ai",
    categoryLabel: "Multimodal Generative AI SaaS",
    badge: "AI Flagship",
    image: "images/project_ai_writer_studio.png",
    demoUrl: "https://ai-mm.vercel.app/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2025 - 2026",
    role: "Creator & Full-Stack AI Engineer",
    overview: "A 2-in-1 multimodal generative AI SaaS engineered specifically for Myanmar SMEs, online shops, and content creators. Eliminates complex prompt engineering by transforming simple product details into natural colloquial Burmese Facebook/TikTok ad copy (PAS & AIDA frameworks), 30-second viral video scripts with 3-second retention hooks, and ready-to-publish PNG/SVG ad banners—paired with local Myanmar fintech payments (KPay, Wave Pay, AYA Pay).",
    problem: "Small Myanmar online shops struggle with robotic English-to-Burmese AI translations, complex chat prompts, separate design tools for banners, and lack of international credit cards for SaaS subscriptions.",
    outcome: "Unified 5 zero-prompt colloquial Burmese workflows with simultaneous PNG/SVG banner export, a zero-auth instant simulator, and cardless local KPay/Wave/AYA Pay micro-credits starting at 5,000 Ks.",
    demoAccess: "Zero-Auth Interactive Simulator live right on the landing page at ai-mm.vercel.app — test Skincare, F&B, and Fashion ad packages with 1 click, no login required.",
    architectureFlow: [
      { step: "01 • Input", name: "Zero-Prompt Form", detail: "Shop owners pick vertical & product perks—no blank prompt engineering" },
      { step: "02 • NLP", name: "Colloquial Burmese Chains", detail: "Domain-tuned PAS/AIDA & 3-second TikTok hook templates" },
      { step: "03 • Visual", name: "Banner Export Studio", detail: "Co-generates ready-to-post PNG/SVG promotional covers & cards" },
      { step: "04 • Billing", name: "Local Fintech Credits", detail: "Pay-as-you-go credit metering via KPay, Wave Pay & AYA Pay" }
    ],
    keyDecisions: [
      { choice: "Structured Zero-Prompt Workflows over open chat box", rationale: "Non-technical merchants convert significantly faster when guided by structured PAS/AIDA inputs with consistent Burmese tone and visual exports." },
      { choice: "Zero-Auth Vertical Simulator + Local Pay-As-You-Go Billing", rationale: "Eliminates sign-up drop-off and international credit card barriers, proving product quality in under 15 seconds." }
    ],

    metrics: [
      { label: "AI Workflows", value: "5 Studios", desc: "Ads, TikTok Scripts, Banners, Reviews, Ideas" },
      { label: "Output Mode", value: "2-in-1 AI", desc: "Simultaneous Burmese copy + banner visual" },
      { label: "Local Payments", value: "KPay / Wave", desc: "Cardless onboarding from 5,000 Ks" },
      { label: "Live Demo", value: "0-Auth Sim", desc: "Instant 1-click vertical simulator" }
    ],

    techStack: {
      ai: ["Localized Burmese NLP Prompt Engineering", "PAS & AIDA Conversion Frameworks", "Multimodal Copy + Banner Pipeline", "Viral 3-Second Hook Script Templates"],
      frontend: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "PWA Manifest & Mobile-First UI", "PNG / SVG Banner Export Studio"],
      backend: ["Streaming Generative API Pipelines", "Credit Metering & Pay-As-You-Go Billing", "Local Fintech Integration (KPay / Wave / AYA Pay)"],
      architecture: ["Zero-Prompt Structured Templates", "Zero-Auth Interactive Simulator", "Edge Asset Delivery", "Localized Burmese UX & Typography"]
    },

    technicalAdvantages: [
      {
        title: "Natural Colloquial Burmese Marketing Prompt Architecture",
        desc: "Engineered domain-tuned PAS (Problem-Agitate-Solution) and AIDA prompt chains that generate idiomatic, high-converting Myanmar prose with natural tone, emojis, and CTAs—avoiding robotic literal translations.",
        icon: "las la-pen-nib"
      },
      {
        title: "2-in-1 Multimodal Copy & Banner Asset Generation Pipeline",
        desc: "Co-generates platform-ready Facebook/TikTok ad copy alongside synchronized Cover Photos and Ad Banners exportable directly as crisp PNG/SVG marketing assets.",
        icon: "las la-magic"
      },
      {
        title: "Zero-Auth Interactive Vertical Simulator",
        desc: "Lets visiting SME owners preview complete generated packages—Facebook Ad, 30s TikTok Script, and Banner Design—across real Myanmar verticals (Skincare, Mohinga Delivery, Fashion) with zero sign-up friction.",
        icon: "las la-rocket"
      },
      {
        title: "Localized Pay-As-You-Go Credit Billing (No Credit Card Required)",
        desc: "Removes international card barriers with a 5,000 Ks starter credit model supporting KPay, Wave Pay, and AYA Pay for mass adoption among local online merchants.",
        icon: "las la-wallet"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Zero-Prompt Guided Workflow for Non-Technical SMEs",
        desc: "Merchants simply pick their shop type and product perks instead of wrestling with blank chat boxes, cutting content creation from hours to seconds.",
        icon: "las la-mouse-pointer"
      },
      {
        title: "3-Second Retention Hook & Scene-by-Scene TikTok Script Layout",
        desc: "Formats generated video scripts into clear second-by-second spoken cues and visual prompts ready for immediate smartphone filming.",
        icon: "las la-video"
      },
      {
        title: "One-Click Copy & Instant Multi-Format Export",
        desc: "Dedicated clipboard copy and PNG/SVG download actions let solo business owners publish directly to Facebook Pages and TikTok Shops from mobile.",
        icon: "las la-download"
      },
      {
        title: "Native Myanmar Typography & Mobile-First PWA Ergonomics",
        desc: "Optimized line-heights, Unicode Burmese rendering, and responsive cards ensure fast, comfortable usage on mid-range mobile devices.",
        icon: "las la-mobile"
      }
    ],

    keyModules: [
      { name: "Facebook & TikTok Conversion Copywriter", desc: "PAS & AIDA structured ad copy with natural Burmese phrasing, emojis, and CTAs." },
      { name: "Viral TikTok / Reels Script Studio", desc: "3-second scroll-stopping hooks paired with timed 30-second spoken scripts." },
      { name: "Cover Photo & Ad Banner Studio", desc: "Generates ready-to-post promotional cover cards and banners in PNG/SVG." },
      { name: "Product Review & 30-Day Content Strategist", desc: "Creates trustworthy product comparisons and monthly posting calendars tailored to target buyers." }
    ]
  },

  "resonance": {
    id: "resonance",
    title: "Resonance — Cross-Platform Audiophile Music Player & Rust DSP Engine",
    subtitle: "Tauri v2 + Wait-Free Rust Audio/DSP Pipeline, DSD/CUE/HLS Playback, AI Karaoke Stem Studio & Web/PWA Streaming",
    category: "fullstack",
    categoryLabel: "Cross-Platform Systems & Audio DSP",
    badge: "Systems Flagship",
    image: "images/project_resonance.png",
    demoUrl: "https://blob-music.vercel.app",
    repoUrl: "https://github.com/zinoo-dez/resonance",
    year: "2025 - 2026",
    role: "Creator & Lead Systems / Full-Stack Engineer",
    overview: "A lightweight, high-fidelity cross-platform music player and audio studio built with Tauri v2, a custom Rust-native audio/DSP engine, and React 19 + TypeScript. Supports bit-perfect hardware output (macOS CoreAudio Hog Mode, Windows WASAPI Exclusive, Android Oboe), Pure-Rust DSD64–512 & CUE sheet playback, 64-bit mastering DSP, two-tier vocal stem separation, Gemini-powered synced lyrics, and a full Web/PWA streaming mode.",
    problem: "Conventional desktop players built on Electron suffer from high memory overhead and JS-thread audio jitter, while lacking bit-perfect hardware exclusivity, native DSD/CUE support, and integrated offline karaoke vocal isolation.",
    outcome: "Engineered a zero-allocation wait-free SPSC audio loop in Rust with 64-bit biquad DSP, 192 kHz hardware rate switching, two-tier STFT/MDX-NET stem separation, and a parity Web/PWA experience deployed on Vercel.",
    demoAccess: "Live Web/PWA edition is deployed at blob-music.vercel.app with built-in synthesized demo tracks and Karaoke Studio. Native desktop/mobile source and CI release workflows are public on GitHub.",
    architectureFlow: [
      { step: "01 • UI & State", name: "React 19 + Zustand", detail: "Split external-store telemetry, Web Audio DSP & PWA offline storage" },
      { step: "02 • IPC & Index", name: "Tauri v2 + SQLite", detail: "Typed IPC commands, rusqlite library index, waveform cache & E2EE sync" },
      { step: "03 • Audio & DSP", name: "Rust Symphonia + Biquad", detail: "64-bit 10-band EQ, WSOLA speed, DSD decimator & STFT/MDX-NET stems" },
      { step: "04 • Native HAL", name: "Wait-Free SPSC Ring", detail: "Zero-alloc CoreAudio Hog, WASAPI Exclusive & Android Oboe output" }
    ],
    keyDecisions: [
      { choice: "Tauri v2 + Rust Wait-Free SPSC Ring Buffer over Electron", rationale: "Eliminates Chromium audio-process overhead and guarantees lock-free, allocation-free DAC callbacks with direct CoreAudio Hog Mode, WASAPI Exclusive, and Android Oboe routing." },
      { choice: "Two-Tier Stem Separation (DSP v3 + UVR-MDX-NET) & GCC-PHAT Calibration", rationale: "Provides instant non-blocking playback with background STFT Wiener vocal isolation, optional ONNX MDX-NET inference, and acoustic loopback latency calibration." }
    ],

    metrics: [
      { label: "Audio Core", value: "64-bit DSP", desc: "192 kHz biquad EQ & WSOLA" },
      { label: "DAC Loop", value: "Zero-Alloc", desc: "128B-aligned wait-free SPSC ring" },
      { label: "Platforms", value: "5 Targets", desc: "macOS, Windows, Linux, Mobile, PWA" },
      { label: "Stem Engine", value: "2-Tier AI/DSP", desc: "STFT Wiener + UVR-MDX-NET" }
    ],

    techStack: {
      ai: ["Gemini Multimodal Audio-to-LRC", "Two-Tier Vocal Stem Separation", "UVR-MDX-NET Complex STFT", "GCC-PHAT Acoustic Calibration", "YIN Pitch Detection"],
      frontend: ["React 19", "TypeScript (Strict)", "Tailwind CSS v4", "Zustand", "Web Audio API & AudioWorklet"],
      backend: ["Rust (Edition 2021)", "Tauri v2 IPC", "Node.js Extractor & Proxy", "AES-256-GCM / HMAC-SHA256"],
      coreEngine: ["Symphonia & Pure-Rust DSD64–512", "64-bit Cascaded Biquad EQ & Limiter", "WSOLA Time-Stretcher (0.5x–2.0x)", "CoreAudio Hog / WASAPI / Android Oboe", "2048-pt RustFFT Spectrum Analyzer"],
      database: ["SQLite (rusqlite) Library Index", "1.5 GB LRU Stem & Stream Cache", "IndexedDB (PWA Offline Storage)"],
      devops: ["GitHub Actions CI (Clippy + Vitest)", "Cross-Platform Release Builds", "Vercel PWA Deployment"],
      architecture: ["Wait-Free SPSC PCM Ring Buffer", "Virtual Segment-Indexed HLS", "CDRWIN .cue Containment Sandbox", "SSRF-Hardened Media Proxy"]
    },

    technicalAdvantages: [
      {
        title: "Wait-Free SPSC Audio Loop & Bit-Perfect Hardware HAL",
        desc: "A 128-byte cache-aligned Single-Producer Single-Consumer ring buffer feeds OS DAC callbacks with zero mutexes, allocations, or syscalls—supporting macOS CoreAudio Hog Mode, Windows WASAPI Exclusive Event-Driven mode, and Android Oboe.",
        icon: "las la-microchip"
      },
      {
        title: "64-Bit Mastering DSP, WSOLA & Pure-Rust DSD Decimator",
        desc: "Combines f64 biquad EQ filters (<-140 dBFS at 192 kHz), 4x ISP lookahead limiting, pitch-preserving WSOLA time-stretching (0.5x–2.0x), and a 64-bit polyphase DSD64–512 to PCM decimator + DoP v1.1 safety interlock.",
        icon: "las la-sliders-h"
      },
      {
        title: "Two-Tier Vocal Stem Separation & GCC-PHAT Latency Calibration",
        desc: "Runs an off-main-thread Studio DSP v3 pipeline (STFT-4096, 2D HPSS, REPET-SIM, F0 pitch-comb, and 2×2 Wiener filter) alongside optional UVR-MDX-NET models and Radix-2 FFT GCC-PHAT acoustic loopback calibration.",
        icon: "las la-wave-square"
      },
      {
        title: "Virtual Segment-Indexed Streaming & Hardened Media Proxy",
        desc: "Implements O(1) startup and O(log N) seeking across 4-hour+ HLS DJ mixes with a 16 MiB RAM LRU cache, strict SSRF/RFC1918 URL validation, and a 256-bit capability-token LAN DLNA/UPnP media server.",
        icon: "las la-shield-alt"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Karaoke Studio with 3-2-1 Cues & Pre-Save Vocal Mixing",
        desc: "Features a high-contrast isolated theater stage with Burmese/English LRC sync, live YIN pitch feedback, -6..+6 semitone key shifting, and a 5-preset vocal mixing deck rendering -1.0 dBFS stereo WAVs.",
        icon: "las la-microphone"
      },
      {
        title: "Audiophile Signal Path Inspector & Per-Device Auto-EQ",
        desc: "Roon-style live Signal Path popover surfaces Bit-Perfect/Exclusive hardware rate & active DSP stages, paired with per-output-device Auto-EQ profiles and safe-volume memory.",
        icon: "las la-headphones"
      },
      {
        title: "Interactive Waveform Scrubber, Ringtone Cutter & Command Palette",
        desc: "SQLite-cached amplitude waveforms with A–B looping, a non-destructive raised-cosine Ringtone Cutter, adaptive album-art theming, and a fuzzy Ctrl+K command launcher.",
        icon: "las la-palette"
      },
      {
        title: "Seamless Desktop, Mobile & PWA Parity",
        desc: "Full Web Audio AudioWorklet DSP graph, IndexedDB persistence, and MediaSession lock-screen controls deliver a responsive browser experience when running outside Tauri.",
        icon: "las la-mobile"
      }
    ],

    keyModules: [
      { name: "Wait-Free AudioEngine & Native HAL", desc: "SPSC ring buffer, CoreAudio Hog, WASAPI Exclusive, and Android Oboe backends." },
      { name: "64-Bit Mastering & Spatial DSP", desc: "10-band/16-band PEQ, WSOLA time-stretcher, harmonic exciter, and 4x ISP limiter." },
      { name: "Two-Tier Stem & Karaoke Engine", desc: "STFT Wiener + UVR-MDX-NET separation, YIN pitch guide, and GCC-PHAT calibration." },
      { name: "Multi-Format Decoder & CUE Sandbox", desc: "Symphonia, Pure-Rust DSD64–512, DoP v1.1, and path-sandboxed CDRWIN .cue parser." },
      { name: "Streaming, HLS & LAN DLNA Cast", desc: "Segment-indexed HLS reader, SSRF-hardened proxy, and UPnP/DLNA media server." },
      { name: "SQLite Library, Sync & Ringtone Studio", desc: "rusqlite FTS index, E2EE CRDT sync outbox, and raised-cosine WAV ringtone cutter." }
    ]
  },

  "enterprise-erp": {
    id: "enterprise-erp",
    title: "Enterprise ERP & Business Operations Platform",
    subtitle: "Multi-Tenant Enterprise Resource Planning, Ledger Accounting & Supply Chain Orchestrator",
    category: "enterprise",
    categoryLabel: "Enterprise ERP & Business Operations",
    badge: "Enterprise ERP",
    image: "images/project_enterprise_erp.png",
    demoUrl: "#",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024 - 2025",
    role: "Lead Full-Stack Architect & Core Developer",
    overview: "A mission-critical, enterprise-grade ERP system built for large-scale operations. It unifies financial accounting & treasury forecasting, multi-warehouse supply chain inventory, procurement & purchase orders, manufacturing/production planning (BOM), CRM pipelines, HR payroll, and multi-tier approval workflows with real-time analytics into a centralized high-throughput platform.",
    problem: "Legacy monolithic accounting & inventory tools slowed past 120ms+ on monthly general ledger queries and suffered concurrent stock overselling across distributed warehouses.",
    outcome: "Slashed financial reporting latency by >79% (<25ms) across 500K+ monthly ledger vouchers with 100% ACID transactional integrity and automated multi-tier RBAC approvals.",
    demoAccess: "Private enterprise deployment (NDA). Architecture deep-dive, partitioned SQL schema strategies, and system specs are documented below.",
    architectureFlow: [
      { step: "01 • Client", name: "Next.js 15 RSC + Virtual Grid", detail: "Keyboard-first Ctrl+K workspace rendering 10K+ voucher lines smoothly" },
      { step: "02 • API", name: "Laravel 11 + RBAC State Machine", detail: "Multi-tier approval engine with pessimistic/optimistic ACID locks" },
      { step: "03 • Async", name: "Redis + Laravel Horizon", detail: "Multi-tier cache invalidation & async ledger/notification workers" },
      { step: "04 • Storage", name: "Partitioned MySQL 8", detail: "Fiscal-month range partitioning serving 500K+ vouchers in <25ms" }
    ],
    keyDecisions: [
      { choice: "Fiscal-Month MySQL Range Partitioning + Redis Cache over full NoSQL migration", rationale: "Preserves strict double-entry ACID ledger guarantees while cutting scan windows to single-month partitions under 25ms." },
      { choice: "Decoupled Next.js 15 Frontend + Laravel 11 API", rationale: "Delivers app-like virtual-scrolled accounting UX while leveraging Laravel's mature transactional ORM, queues, and RBAC policies." }
    ],
    
    // Quick Metrics
    metrics: [
      { label: "Ledger Volume", value: "500K+/mo", desc: "Automated journal reconciliations" },
      { label: "Query Latency", value: "< 25ms", desc: "Indexed & Redis cached" },
      { label: "Workflow Tiers", value: "Multi-level", desc: "Dynamic RBAC approval rules" },
      { label: "Data Integrity", value: "ACID 100%", desc: "Strict DB isolation locks" }
    ],

    // Tech Stack
    techStack: {
      frontend: ["Next.js 15 (App Router)", "TypeScript", "Tailwind CSS", "React Query (TanStack)", "Recharts"],
      backend: ["Laravel 11 REST API", "PHP 8.3", "Laravel Horizon (Queue Workers)", "Custom State Machine"],
      database: ["MySQL 8.0 (Partitioned Tables)", "Redis Cluster (Cache & Locks)", "MinIO / S3"],
      architecture: ["Decoupled Frontend/Backend", "Multi-Tenant Isolation", "Role-Based Access Control (RBAC)", "Event-Driven Queues"]
    },

    // Technical Advantages 
    technicalAdvantages: [
      {
        title: "Decoupled Architecture with Next.js 15 & Laravel 11",
        desc: "Combines React Server Components (RSC) and client-side streaming for sub-second UI rendering with Laravel 11's robust, secure, and battle-tested transactional REST API backend.",
        icon: "las la-cubes"
      },
      {
        title: "Partitioned MySQL & Multi-Tier Redis Caching",
        desc: "High-volume tables (General Ledger vouchers, Audit logs, Inventory movements) use range partitioning by fiscal year/month. Frequently accessed master records and exchange rates are cached in Redis with sub-millisecond invalidation pipelines.",
        icon: "las la-database"
      },
      {
        title: "ACID Transaction Locks & Concurrency Control",
        desc: "Pessimistic and optimistic locking mechanisms prevent race conditions and duplicate allocations during simultaneous multi-warehouse stock fulfillment and balance deductions.",
        icon: "las la-shield-alt"
      },
      {
        title: "Event-Driven Approval Workflows & Async Queues",
        desc: "Configurable multi-tier authorization hierarchy (e.g., Department Head -> Finance Controller -> Managing Director) executed via state-machine pattern with Laravel Horizon queue workers processing notifications and ledger postings asynchronously.",
        icon: "las la-network-wired"
      }
    ],

    // UI/UX Advantages (UI/UX  )
    uiUxAdvantages: [
      {
        title: "High-Density Data Ergonomics with Virtual Scrolling",
        desc: "Optimized for accounting professionals who process hundreds of rows daily. Implements virtual scrolling for 10,000+ line vouchers without DOM bloat, customizable columns, and instant pinned totals.",
        icon: "las la-table"
      },
      {
        title: "Keyboard-First Shortcuts & Command Palette (Ctrl+K)",
        desc: "Power users can navigate menus, trigger new vouchers, approve pending requests, and search customer records entirely via keyboard shortcuts without touching the mouse.",
        icon: "las la-keyboard"
      },
      {
        title: "Contextual Drawers & Non-Blocking Side-Sheets",
        desc: "Secondary lookups (supplier details, past purchase history, tax calculation breakdown) open in sleek sliding side drawers, preserving the user's primary form entry state.",
        icon: "las la-columns"
      },
      {
        title: "Low-Fatigue Dark Mode & High-Contrast Light Mode",
        desc: "Engineered specifically for 8+ hour operational shifts. Uses calibrated contrast ratios (WCAG AAA compliant) that reduce eye fatigue in dark conditions while ensuring crystal clear sunlight visibility in light mode.",
        icon: "las la-adjust"
      }
    ],

    // Key System Modules
    keyModules: [
      { name: "Financial Accounting & General Ledger", desc: "Automated double-entry journals, chart of accounts, profit & loss, balance sheet, and currency conversion." },
      { name: "Supply Chain & Multi-Warehouse Inventory", desc: "Batch/lot tracking, barcode scanner support, reorder alerts, inter-warehouse transfers, and FIFO/LIFO valuation." },
      { name: "Procurement & Purchase Orders", desc: "Vendor quotation comparisons, automated purchase requisition approvals, and Goods Received Notes (GRN) matching." },
      { name: "Manufacturing & Bill of Materials (BOM)", desc: "Multi-level raw material planning, production order tracking, scrap calculation, and work-center scheduling." },
      { name: "HR, Attendance & Payroll", desc: "Biometric clock-in integration, shift scheduling, tiered overtime rules, tax deductions, and payslip generation." },
      { name: "Executive BI Analytics & Audit Trail", desc: "Real-time revenue telemetry, drill-down KPIs, and tamper-proof IP-logged immutable audit trails." }
    ]
  },

  "billiards-erp": {
    id: "billiards-erp",
    title: "Billiards Club ERP & Business Operations Suite",
    subtitle: "Real-Time Venue Management, Tiered Billing Engine & Smart POS Ecosystem",
    category: "enterprise",
    categoryLabel: "Enterprise Club Management & POS",
    badge: "Enterprise ERP",
    image: "images/project_billiards_erp.png",
    demoUrl: "#",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024 - 2025",
    role: "Full-Stack System Architect & Developer",
    overview: "A specialized ERP and Point of Sale (POS) system engineered for high-traffic commercial billiard clubs, VIP lounges, and entertainment venues. Features millisecond-precision session timers, automated tiered hourly billing, interactive table floorplans, integrated kitchen/bar POS, CCTV audit logging, and real-time revenue telemetry.",
    
    // Quick Metrics
    metrics: [
      { label: "Sync Latency", value: "< 100ms", desc: "Real-time WebSocket table sync" },
      { label: "Billing Precision", value: "To-the-Second", desc: "Automated tiered rate matrix" },
      { label: "Hardware Support", value: "ESC/POS", desc: "Direct thermal receipt & scanner" },
      { label: "Offline Resilience", value: "100% Cache", desc: "Local queue recovery on reconnect" }
    ],

    techStack: {
      frontend: ["Next.js 15", "TypeScript", "Tailwind CSS", "Lucide Icons", "WebSockets / Pusher Echo"],
      backend: ["Laravel 11 REST API", "PHP 8.3", "Redis Pub/Sub", "Automated Billing Cron Engine"],
      database: ["MySQL 8.0", "Redis (Active Session Store)", "IndexedDB (Offline Cache)"],
      architecture: ["Real-Time Event Broadcast", "Hardware Peripheral Integration", "POS Terminal Sync"]
    },

    technicalAdvantages: [
      {
        title: "Sub-Second WebSocket Synchronization Across Terminals",
        desc: "Table states (Available, Occupied, Paused, VIP, Cleaning), live timers, and bill accumulations synchronize instantly across cashier counters, floor waiter tablets, and manager dashboards via Redis Pub/Sub and WebSockets.",
        icon: "las la-bolt"
      },
      {
        title: "Precision Tiered Hourly Billing Algorithm",
        desc: "Computes fees down to the second, dynamically transitioning between Peak/Off-Peak hourly rates, VIP membership discounts, table type premiums (e.g. Snooker vs French Billiards vs Pool), and minimum spend rules without manual staff intervention.",
        icon: "las la-calculator"
      },
      {
        title: "Offline-Resilient POS Architecture",
        desc: "Leverages browser IndexedDB caching so cashiers can continue taking orders and printing receipts even if the network drops temporarily, automatically syncing and reconciling when connectivity restores.",
        icon: "las la-wifi"
      },
      {
        title: "Native Hardware ESC/POS Thermal Printing & Scanner Hook",
        desc: "Direct USB/Network thermal receipt printer communication using raw ESC/POS commands for instant bill printing and direct barcode scanner event listeners for rapid snack/drink billing.",
        icon: "las la-print"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Visual Interactive Table Floorplan & Status Matrix",
        desc: "A high-visibility graphical bird's-eye layout of the club floor. Tables display glowing color-coded borders (Green for Free, Blue for Occupied, Orange for Warning, Red for Extended), active timers, and live running bills at a glance.",
        icon: "las la-th"
      },
      {
        title: "One-Touch Quick POS Order Overlay",
        desc: "Designed for fast bartender and waiter input on touchscreens. Features large tap targets, categorized visual food/beverage grids, quantity quick-steppers, and rapid kitchen order ticket (KOT) firing.",
        icon: "las la-mobile-alt"
      },
      {
        title: "One-Click Split, Merge & Transfer Bill Workflows",
        desc: "Players switching tables or splitting bills can be handled in 2 taps with instant visual calculation and split receipt previews, eliminating checkout friction during crowded night shifts.",
        icon: "las la-exchange-alt"
      },
      {
        title: "Visual Shift Handover & Real-Time Cash Drawer Telemetry",
        desc: "Cashiers can perform shift handovers with automated reconciliation between physical cash in drawer, POS digital payments, credit cards, and system recorded totals.",
        icon: "las la-cash-register"
      }
    ],

    keyModules: [
      { name: "Live Table Matrix & Session Timers", desc: "Color-coded visual table statuses with live ticking elapsed time, pause/resume, and rate switching." },
      { name: "Integrated Food & Beverage POS", desc: "Multi-category kitchen/bar orders with modifiers, combo packages, inventory deduction, and KOT dispatch." },
      { name: "Membership & VIP Wallet Management", desc: "Tiered loyalty discounts, prepaid top-up balances, and play history tracking." },
      { name: "Staff Attendance, Commission & Payroll", desc: "Shift scheduling, overtime tracking, referee/waiter commission sharing, and salary disbursements." },
      { name: "Security CCTV & State Change Audit Logs", desc: "Every pause, discount, free game, or bill void is strictly logged with cashier timestamp and reason code." }
    ]
  },

  "shoppulse": {
    id: "shoppulse",
    title: "ShopPulse - Enterprise Microservices E-Commerce Engine",
    subtitle: "Distributed B2B2C Marketplace Architecture Orchestrated Across 14 NestJS Microservices",
    category: "enterprise",
    categoryLabel: "Enterprise Microservices & Distributed Systems",
    badge: "Enterprise Microservices",
    image: "images/project_shoppulse.png",
    demoUrl: "#",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024 - 2025",
    role: "Principal Distributed Systems Engineer",
    overview: "A distributed, event-driven B2B2C e-commerce engine engineered to handle high transaction concurrency. Orchestrated across 14 decoupled NestJS microservices communicating via ultra-fast gRPC and Protobuf, backed by BullMQ queues, Elasticsearch search clustering, Redis cache layers, PostgreSQL, and MongoDB.",
    problem: "Monolithic marketplaces choke during flash-sale checkouts due to heavy JSON REST serialization between services, dual-write inventory drift, and slow SQL LIKE catalog searches.",
    outcome: "Cut inter-service payload overhead by 70% using binary gRPC/Protobuf across 14 NestJS services, guaranteed rollback safety via BullMQ Sagas, and delivered <18ms faceted search via Elasticsearch.",
    demoAccess: "Distributed microservices architecture showcase (Docker & Kubernetes manifests). Full service topology and Saga workflow specs below.",
    architectureFlow: [
      { step: "01 • Edge", name: "Next.js 15 + API Gateway", detail: "JWT auth, rate limiting, and optimistic filter/cart UX" },
      { step: "02 • Mesh", name: "14 NestJS gRPC Services", detail: "Binary Protobuf RPC across Auth, Cart, Order, Payment, Fraud & Vendor" },
      { step: "03 • Saga", name: "BullMQ Compensating Queues", detail: "Automated inventory & payment rollbacks on partial checkout failures" },
      { step: "04 • Data", name: "Polyglot Persistence", detail: "PostgreSQL (ACID orders), MongoDB (catalog), Elasticsearch (<18ms)" }
    ],
    keyDecisions: [
      { choice: "Binary gRPC/Protobuf over internal JSON REST", rationale: "Strict `.proto` contracts eliminate cross-team schema drift and reduce internal network serialization overhead by ~70%." },
      { choice: "BullMQ Orchestrated Saga over distributed 2-Phase Commit", rationale: "Avoids cross-service lock contention during checkout spikes while guaranteeing eventual consistency via compensating rollback jobs." }
    ],
    
    metrics: [
      { label: "Microservices", value: "14 Services", desc: "Decoupled bounded contexts" },
      { label: "RPC Throughput", value: "5x Faster", desc: "Binary gRPC Protobuf serialization" },
      { label: "Search Latency", value: "< 18ms", desc: "Elasticsearch faceted engine" },
      { label: "Distributed Saga", value: "100% Reliable", desc: "BullMQ compensating transactions" }
    ],

    techStack: {
      frontend: ["Next.js 15 (App Router)", "TypeScript", "Tailwind CSS", "Zustand State", "Framer Motion"],
      backend: ["NestJS (14 Microservices)", "gRPC & Protocol Buffers", "Redis & BullMQ (Message Broker)", "REST API Gateway"],
      database: ["PostgreSQL (Orders, Users, Ledger)", "MongoDB (Product Catalog & Specs)", "Elasticsearch (Search Engine)"],
      devops: ["Docker & Docker Compose", "Kubernetes (K8s Manifests)", "GitHub Actions CI/CD", "Prometheus & Grafana"]
    },

    technicalAdvantages: [
      {
        title: "14 Decoupled Domain Microservices via Binary gRPC",
        desc: "Services (Auth, Catalog, Cart, Order, Payment, Shipping, Notification, Inventory, Recommendation, Fraud Detection, Vendor Portal, Analytics, Review, API Gateway) communicate via binary Protocol Buffers, cutting network overhead by up to 70%.",
        icon: "las la-network-wired"
      },
      {
        title: "Distributed Saga Pattern with Compensating Transactions",
        desc: "Eliminates dual-write inconsistencies during multi-service checkouts. If payment fails or stock allocation drops, BullMQ orchestrates automated compensating transactions to rollback reserved inventory and notify the customer.",
        icon: "las la-sync-alt"
      },
      {
        title: "Elasticsearch Faceted Search & Live Aggregation",
        desc: "Indexed across millions of product SKUs with typo-tolerant fuzzy matching, multi-attribute filtering (brand, size, price, rating), and instant synonym expansion delivering query responses under 18ms.",
        icon: "las la-search"
      },
      {
        title: "ML-Powered Real-Time Fraud & Velocity Detection",
        desc: "Analyzes checkout velocity, IP geolocation anomalies, card token mismatch patterns, and order size deviations using an integrated scoring microservice before routing to payment gateways.",
        icon: "las la-user-shield"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Zero-Latency Instant Dynamic Filtering",
        desc: "Category, price slider, and brand filter changes update the product grid optimistically with smooth layout transitions, preserving URL state for instant sharing.",
        icon: "las la-filter"
      },
      {
        title: "3-Step Frictionless Accordion Checkout",
        desc: "Streamlined single-page checkout flow with smart address autocomplete, saved card tokens, estimated delivery day badges, and real-time coupon validation.",
        icon: "las la-shopping-cart"
      },
      {
        title: "Multi-Tenant Vendor Portal Command Center",
        desc: "Vendors get a dedicated interface with live sales graphs, inventory telemetry, batch product upload wizards, customer inquiry chats, and payout ledgers.",
        icon: "las la-store"
      },
      {
        title: "Delightful Micro-Interactions & Flying Cart Feedback",
        desc: "Features interactive add-to-cart fly animations, animated skeleton loaders to prevent layout shifts (CLS < 0.01), and non-intrusive toast notifications with undo actions.",
        icon: "las la-magic"
      }
    ],

    keyModules: [
      { name: "High-Throughput API Gateway", desc: "JWT authentication, rate limiting, request routing, and payload validation." },
      { name: "Product Catalog & Elasticsearch Cluster", desc: "Multi-variant products, dynamic attribute schemas, and instant faceted search." },
      { name: "Cart & Order Saga Orchestrator", desc: "Distributed cart sessions, reservation locks, and multi-service order fulfillment." },
      { name: "Payment & Fraud Shield", desc: "Multi-gateway tokenization (Stripe, PayPal, Local Mobile Pay) and ML velocity scoring." },
      { name: "Vendor Management & Payouts", desc: "Commission splits, automatic settlement schedules, and vendor performance analytics." }
    ]
  },

  "ai-abc": {
    id: "ai-abc",
    title: "Abc AI - Production-Grade AI Engineering Hub",
    subtitle: "Open-Access Curriculum & Interactive LLMOps Architectural Guide for Software Engineers",
    category: "community",
    categoryLabel: "Public AI Engineering & Educational Hub",
    badge: "Public Tool",
    image: "images/project_ai_abc.png",
    demoUrl: "https://ai-abc.vercel.app/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024",
    role: "Creator & Lead AI Engineer",
    overview: "A comprehensive, open-access engineering platform built for software developers transitioning into Production AI & LLMOps. It features interactive mathematical formula visualizers for QLoRA rank math, Web-scale Data Deduplication pipelines (MinHash LSH), Multi-Agent DAG orchestration engines, and high-throughput vLLM serving benchmarks.",
    
    metrics: [
      { label: "Edge TTFB", value: "< 45ms", desc: "Vercel Global Edge Network" },
      { label: "Core Modules", value: "6 Full Guides", desc: "Data prep to Agentic serving" },
      { label: "Interactive Tools", value: "LaTeX & Simulators", desc: "Real-time client-side math" },
      { label: "Accessibility", value: "100% Free", desc: "Open to global dev community" }
    ],

    techStack: {
      frontend: ["Next.js 16 (App Router)", "TypeScript", "Tailwind CSS", "KaTeX Math Rendering", "Lucide Icons"],
      architecture: ["Edge Runtime", "Static Site Generation (SSG)", "Incremental Static Regeneration (ISR)", "Web Workers"],
      deployment: ["Vercel Edge Platform", "Automated GitHub CI/CD"]
    },

    technicalAdvantages: [
      {
        title: "Edge SSG & ISR Architecture for Global < 45ms Latency",
        desc: "All rich markdown modules, diagrams, and code snippets are statically pre-rendered and deployed across Vercel's worldwide Edge CDN, ensuring instantaneous load times regardless of geography.",
        icon: "las la-globe"
      },
      {
        title: "Real-Time KaTeX Mathematical Matrix Visualizer",
        desc: "Client-side KaTeX engine renders complex LoRA rank adaptation formulas ($W = W_0 + B \\times A$), attention scaling vectors, and token perplexity curves with zero layout shift.",
        icon: "las la-calculator"
      },
      {
        title: "Interactive Multi-Agent Graph Simulator",
        desc: "Simulates Directed Acyclic Graph (DAG) task dispatching, agent-to-agent reflection loops, and state memory passing in real-time in the browser using Web Workers.",
        icon: "las la-project-diagram"
      },
      {
        title: "SEO-Optimized Semantic Markdown Engine with Structured Data",
        desc: "Comprehensive JSON-LD article schemas, semantic HTML5 headings, and OpenGraph social card generators ensure optimal Google search indexing for AI engineering terms.",
        icon: "las la-search"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Cognitive Dark-First Design (WCAG AAA)",
        desc: "Carefully calibrated color palette with deep obsidian backgrounds, high-readability Fira Code monospace fonts, and syntax-highlighted code blocks designed for long hours of technical study.",
        icon: "las la-moon"
      },
      {
        title: "Sticky Table of Contents with Reading Progress Indicator",
        desc: "Smooth scroll tracking dynamically highlights the active subsection while a top linear progress bar informs the developer of their progress through the guide.",
        icon: "las la-list-ol"
      },
      {
        title: "One-Click Multi-Language Code Snippet Copy & Tab Switcher",
        desc: "Switch between Python (PyTorch/Transformers), TypeScript (LangChain/Vercel AI SDK), and Bash CLI commands seamlessly with visual feedback.",
        icon: "las la-code"
      },
      {
        title: "Visual Architecture Flowcharts with Hover Zoom",
        desc: "Crisp vector diagrams illustrating tokenization pipelines, KV caching memory flows, and data deduplication stages with interactive zoom on click.",
        icon: "las la-sitemap"
      }
    ],

    keyModules: [
      { name: "Web-Scale Data Preparation & Deduplication", desc: "MinHash LSH, Exact Substring deduplication, and quality filtering algorithms." },
      { name: "Efficient Fine-Tuning with LoRA & QLoRA", desc: "Rank math, quantization trade-offs, and memory footprint calculations for consumer GPUs." },
      { name: "Multi-Agent System Architectures", desc: "DAG orchestration, tool invocation protocols, and persistent memory stores." },
      { name: "High-Throughput LLM Serving & vLLM", desc: "PagedAttention, continuous batching, and speculative decoding benchmarks." }
    ]
  },

  "gostep": {
    id: "gostep",
    title: "GoStep - Enterprise System Design & Microservices Platform",
    subtitle: "Interactive Distributed Architecture Simulator & Visual Case Study Explorer",
    category: "community",
    categoryLabel: "Public System Architecture Platform",
    badge: "Public Tool",
    image: "images/project_gostep.png",
    demoUrl: "https://gostep.vercel.app/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024",
    role: "System Architect & Platform Creator",
    overview: "A comprehensive developer education platform designed to master enterprise-scale system design and microservices patterns. Features interactive step-by-step simulators for database sharding, CQRS, event-driven queues, rate limiting algorithms, and cache eviction strategies.",
    
    metrics: [
      { label: "Architecture Patterns", value: "10+ Patterns", desc: "CQRS, Saga, Sharding, Caching" },
      { label: "Interactive Simulators", value: "Real-Time", desc: "State machine packet animations" },
      { label: "Performance", value: "60 FPS", desc: "Canvas/SVG smooth rendering" },
      { label: "Access", value: "100% Free", desc: "Open educational tool" }
    ],

    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas & SVG Animations", "Lucide Icons"],
      architecture: ["Client-Side Simulation Engine", "Deterministic State Machine", "Interactive Sliders"],
      deployment: ["Vercel Edge Platform"]
    },

    technicalAdvantages: [
      {
        title: "Deterministic Client-Side Distributed System Simulation Engine",
        desc: "Simulates network latency, packet loss, worker concurrency, and database replication lag with real-time throughput/bottleneck metric tracking.",
        icon: "las la-cogs"
      },
      {
        title: "60 FPS Hardware-Accelerated SVG/Canvas Animation Layer",
        desc: "Renders hundreds of moving data packets, queue buffers, and node status pulses with smooth 60fps performance without draining CPU or memory.",
        icon: "las la-tachometer-alt"
      },
      {
        title: "Modular Distributed Architecture Pattern Library",
        desc: "Structured patterns covering CQRS, Event Sourcing, CAP Theorem trade-offs, Sharding Hash Rings, and Rate Limiters (Token Bucket vs Leaky Bucket).",
        icon: "las la-sitemap"
      },
      {
        title: "Zero-Dependency Lightweight State Management",
        desc: "Built with pure TypeScript deterministic reducers, ensuring instant simulation resets, pause/resume state tracking, and repeatable step execution.",
        icon: "las la-code-branch"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Step-by-Step Interactive Visual Debugger Controls",
        desc: "Engineers can play, pause, slow down, or step through architectural message flows one packet at a time to deeply understand system failure states.",
        icon: "las la-play-circle"
      },
      {
        title: "Live Parameter Tuning Sliders with Instant Metric Feedback",
        desc: "Drag sliders to increase traffic from 1,000 to 1,000,000 req/s, adjust cache TTL, or add database replicas, and watch how system bottlenecks shift dynamically.",
        icon: "las la-sliders-h"
      },
      {
        title: "Monolith vs Microservices Side-by-Side Trade-off Visualizer",
        desc: "Visual comparative matrices showing latency, maintenance complexity, deployment velocity, and cost trade-offs between architectural paradigms.",
        icon: "las la-balance-scale"
      },
      {
        title: "Clean Modern Blueprint Aesthetic",
        desc: "Designed with an engineering blueprint motif featuring grid overlays, neon trace paths, and high-legibility tech typography.",
        icon: "las la-drafting-compass"
      }
    ],

    keyModules: [
      { name: "Distributed Cache Strategies (Cache-Aside, Write-Through)", desc: "Simulates hit/miss ratios, stale reads, and dogpiling prevention." },
      { name: "Database Sharding & Consistent Hashing", desc: "Visualizes hash rings, virtual nodes, and rebalancing costs." },
      { name: "Message Queues & Event-Driven Decoupling", desc: "Buffering, dead-letter queues, backpressure handling, and consumer groups." },
      { name: "Rate Limiting & Circuit Breakers", desc: "Token bucket simulations and exponential backoff retry flows under high load." }
    ]
  },

  "easygrpc": {
    id: "easygrpc",
    title: "Easy gRPC - Visual API Studio & Testing Playground",
    subtitle: "In-Browser Protobuf Schema Designer & Live Microservices Testing Workbench",
    category: "community",
    categoryLabel: "Developer Tools & API Studio",
    badge: "Public Tool",
    image: "images/project_easygrpc.png",
    demoUrl: "https://easygrpc.vercel.app/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024",
    role: "Full-Stack Creator & Tool Architect",
    overview: "A developer tool that simplifies gRPC and Protocol Buffers development. It provides an in-browser Protobuf schema editor, dynamic form generation for RPC payloads, client/server streaming simulators, and one-click code generation for multiple programming languages.",
    
    metrics: [
      { label: "AST Parsing", value: "Client-Side", desc: "In-browser Protobuf syntax compiler" },
      { label: "Streaming Modes", value: "All 4 Types", desc: "Unary, Server, Client, Bidi" },
      { label: "Code Export", value: "6 Languages", desc: "Go, Node, Python, Java, C#, Rust" },
      { label: "Setup Time", value: "0 Seconds", desc: "No CLI installation needed" }
    ],

    techStack: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "Monaco Code Editor", "Lucide Icons"],
      coreEngine: ["Protobuf.js AST Parser", "Mock Data Generator", "WebSocket RPC Bridge"],
      deployment: ["Vercel Edge Platform"]
    },

    technicalAdvantages: [
      {
        title: "In-Browser Protobuf AST Compiler & Validator",
        desc: "Parses `.proto` files in real-time, validating syntax errors, missing package declarations, and mismatched field types instantly without requiring server roundtrips.",
        icon: "las la-terminal"
      },
      {
        title: "Dynamic Form Generator from Protobuf RPC Definitions",
        desc: "Inspects RPC request message schemas and automatically builds intuitive input forms for complex nested messages, repeated arrays, and enum dropdowns.",
        icon: "las la-edit"
      },
      {
        title: "Support for All 4 gRPC Streaming Patterns",
        desc: "Simulates Unary RPC, Server Streaming, Client Streaming, and Bidirectional Streaming calls with visual message frame logs and packet timeline inspectors.",
        icon: "las la-stream"
      },
      {
        title: "Polyglot Client Code Generator",
        desc: "Generates production-ready gRPC client boilerplates in Go, TypeScript/Node.js, Python, Java, C#, and Rust with proper error handling and metadata headers.",
        icon: "las la-file-code"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Dual-Pane Professional Studio Workspace",
        desc: "Left side features a Monaco code editor with syntax highlighting for `.proto` definitions; right side hosts the interactive invocation panel, response payload viewer, and latency charts.",
        icon: "las la-columns"
      },
      {
        title: "JSON / Protobuf Raw Hex Switcher",
        desc: "Inspect payloads in formatted JSON or inspect the actual binary wire representation to understand byte-level serialization efficiency.",
        icon: "las la-eye"
      },
      {
        title: "History & Collection Presets Management",
        desc: "Save frequently used RPC calls into organized collections and recall past request payloads from local history with one click.",
        icon: "las la-history"
      },
      {
        title: "cURL & gRPCurl CLI Export Integration",
        desc: "Export active payloads into copy-pasteable `grpcurl` commands with all metadata headers pre-formatted for terminal debugging.",
        icon: "las la-terminal"
      }
    ],

    keyModules: [
      { name: "Interactive Proto Syntax Editor", desc: "Full autocomplete, linting, and error marker support powered by Monaco Editor." },
      { name: "Dynamic Request Builder", desc: "Nested message forms, enum selectors, and repeated array builders." },
      { name: "Live Response Inspector & Latency Monitor", desc: "Status codes, metadata headers, and roundtrip latency tracking." },
      { name: "Mock Server Response Engine", desc: "Generates realistic mock data payloads based on field types." }
    ]
  },

  "freecountries": {
    id: "freecountries",
    title: "Free Countries API & Global Data Explorer",
    subtitle: "High-Performance Global Geospatial Dataset & Edge REST Endpoint Portal",
    category: "community",
    categoryLabel: "Open Data & REST Service",
    badge: "Public Tool",
    image: "images/project_freecountries.png",
    demoUrl: "https://freecountries.vercel.app/?v=1",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024",
    role: "Open Source Creator & API Engineer",
    overview: "An open-source global country dataset and REST API portal featuring an interactive data explorer, vector maps, population metrics, currencies, and capital city endpoints for developer integration with sub-30ms edge caching.",
    
    metrics: [
      { label: "Response Latency", value: "< 30ms", desc: "Edge cached with Brotli compression" },
      { label: "Countries Covered", value: "250+ Regions", desc: "Flags, currencies, borders, coords" },
      { label: "Payload Savings", value: "Up to 90%", desc: "Granular field filtering support" },
      { label: "Uptime", value: "99.99%", desc: "Vercel Global Edge Infrastructure" }
    ],

    techStack: {
      frontend: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Vector Map Overlays", "Lucide Icons"],
      backend: ["Next.js Edge API Routes", "Vercel Edge Cache (`stale-while-revalidate`)"],
      deployment: ["Vercel Global Edge Network"]
    },

    technicalAdvantages: [
      {
        title: "Sub-30ms Global Edge Caching with Brotli Compression",
        desc: "Utilizes HTTP Cache-Control `s-maxage=86400, stale-while-revalidate=604800` headers across edge servers, delivering instant responses with minimal origin hits.",
        icon: "las la-bolt"
      },
      {
        title: "Granular Field Filtering Query Parameter Engine",
        desc: "Supports `?fields=name,capital,currencies,population` to strip unnecessary JSON payload data, reducing network transfer sizes by up to 90% for mobile clients.",
        icon: "las la-filter"
      },
      {
        title: "Fuzzy Multi-Attribute Search & GeoJSON Coordinates",
        desc: "Instant search matching country common names, official names, ISO 3166-1 alpha-2/alpha-3 codes, capital cities, and calling codes.",
        icon: "las la-search"
      },
      {
        title: "Zero-Downtime Static Dataset Compilation",
        desc: "Compiled statically at build time with automated schema validation tests to ensure zero null-pointer exceptions in consuming applications.",
        icon: "las la-shield-alt"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Interactive World Map with Instant Vector Highlighting",
        desc: "Hovering over interactive vector country shapes highlights geographical borders and opens an instant statistical card with flag, capital, and population.",
        icon: "las la-globe-americas"
      },
      {
        title: "Live Interactive API Request Builder & Response Formatter",
        desc: "Developers can toggle endpoint filters with checkboxes and see real-time syntax-highlighted JSON responses alongside instant copyable `fetch` and `cURL` snippets.",
        icon: "las la-terminal"
      },
      {
        title: "Instant Multi-Filter Sidebar with Continent Badges",
        desc: "Filter by Africa, Americas, Asia, Europe, and Oceania with instant counts and flag icons without full-page reloads.",
        icon: "las la-th-large"
      },
      {
        title: "Responsive Clean Visual Cards with Flag SVGs",
        desc: "High-resolution SVG flag rendering ensures crisp visual display on Retina screens alongside population bar indicators.",
        icon: "las la-flag"
      }
    ],

    keyModules: [
      { name: "Global Country Directory & Search", desc: "Instant search and filter across 250+ nations and autonomous regions." },
      { name: "Live API Playground", desc: "Interactive endpoint tester with parameter customizer and live JSON viewer." },
      { name: "Geographical & Currency Converter Helpers", desc: "Timezone cross-referencing and currency symbol mappings." },
      { name: "Developer Documentation & Integration Guides", desc: "Quick-start guides for React, Node.js, Python, and Flutter developers." }
    ]
  },

  "easygraphql": {
    id: "easygraphql",
    title: "Easy GraphQL - Schema Visualizer & Query Builder",
    subtitle: "Interactive Schema Graph Visualizer & Live GraphQL Query Workbench",
    category: "community",
    categoryLabel: "Developer Tools & GraphQL Studio",
    badge: "Public Tool",
    image: "images/project_easygraphql.png",
    demoUrl: "https://easygraphql.vercel.app/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024",
    role: "Full-Stack Creator & Frontend Architect",
    overview: "An interactive GraphQL schema visualizer and query builder providing real-time force-directed schema node graphs, mutation playgrounds, query complexity analysis, and visual relationship mapping.",
    
    metrics: [
      { label: "Graph Engine", value: "D3 / Canvas", desc: "Force-directed relational node map" },
      { label: "AST Parser", value: "GraphQL-JS", desc: "In-browser SDL & introspection" },
      { label: "Complexity Check", value: "Real-Time", desc: "Depth & resource cost analyzer" },
      { label: "Playground", value: "Monaco", desc: "Intelligent autocomplete editor" }
    ],

    techStack: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "D3.js Force Simulation", "Monaco Editor"],
      coreEngine: ["GraphQL-JS Schema Parser", "Query Generator", "Complexity Analyzer"],
      deployment: ["Vercel Edge Platform"]
    },

    technicalAdvantages: [
      {
        title: "Client-Side GraphQL SDL AST Parser & Introspection Engine",
        desc: "Parses raw GraphQL schema strings or live endpoint introspection JSON into structured type definitions, relationships, directives, and scalar types entirely in the browser.",
        icon: "las la-project-diagram"
      },
      {
        title: "Force-Directed Relational Graph Layout Algorithm",
        desc: "Renders schema types and query relationships as an interactive force-directed node network with spring physics, collision detection, and zoom/pan viewport navigation.",
        icon: "las la-sitemap"
      },
      {
        title: "Point-and-Click Visual Query & Mutation Generator",
        desc: "Clicking on schema fields dynamically generates syntactically valid GraphQL queries with proper variable declarations, nested selections, and fragment arguments.",
        icon: "las la-mouse-pointer"
      },
      {
        title: "Real-Time Query Complexity & Depth Analyzer",
        desc: "Evaluates query depth and circular reference risks before executing, preventing denial-of-service (DoS) attacks on backend GraphQL resolvers.",
        icon: "las la-tachometer-alt"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Interactive Pannable & Zoomable Schema Node Map",
        desc: "Engineers can drag nodes, pin critical entities, search specific types, and filter root Query/Mutation/Subscription branches effortlessly.",
        icon: "las la-expand-arrows-alt"
      },
      {
        title: "Type Inspector Sidebar with Deprecation Notices",
        desc: "Clicking any node reveals a detailed inspector showing field descriptions, arguments, return types, and `@deprecated` tags.",
        icon: "las la-info-circle"
      },
      {
        title: "Monaco GraphQL Playground with Live Autocomplete",
        desc: "Industry-standard code editor with auto-formatting, bracket matching, schema-aware auto-completion, and real-time syntax error markers.",
        icon: "las la-code"
      },
      {
        title: "One-Click Query & Mock Response Sharing",
        desc: "Generates compressed shareable URLs encoding the current schema and query state, allowing teams to collaborate on schema designs instantly.",
        icon: "las la-share-alt"
      }
    ],

    keyModules: [
      { name: "Schema Node Graph Visualizer", desc: "Interactive spring-physics visualization of GraphQL types and links." },
      { name: "Point-and-Click Query Builder", desc: "Select fields visually to build queries, mutations, and subscriptions." },
      { name: "Type & Directive Inspector", desc: "Detailed breakdown of scalar types, interfaces, unions, and custom directives." },
      { name: "Query Execution & Mock Testing Panel", desc: "Test queries against live GraphQL HTTP endpoints or mock resolvers." }
    ]
  },

  "learnprd": {
    id: "learnprd",
    title: "Learn PRD - Interactive Product Requirement Guide",
    subtitle: "Standardized Engineering Product Spec Framework & Interactive Validator for Developers & PMs",
    category: "community",
    categoryLabel: "Product Engineering & Dev Process Framework",
    badge: "Public Tool",
    image: "images/project_learnprd.png",
    demoUrl: "https://learnprd.vercel.app/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024",
    role: "Product Engineer & Platform Author",
    overview: "An interactive Product Requirement Document (PRD) standards platform empowering developers and Product Managers to master engineering specifications, user flows, non-functional requirements (NFR), and product checklists with real-time export to Markdown and Jira.",
    
    metrics: [
      { label: "Spec Standards", value: "Silicon Valley", desc: "Based on Uber, Airbnb, Stripe models" },
      { label: "Export Formats", value: "Markdown & Jira", desc: "Instant 1-click clipboard export" },
      { label: "Checklist Matrix", value: "DoD Included", desc: "Engineering handoff validator" },
      { label: "State Persistence", value: "LocalStorage", desc: "Auto-saves draft progress" }
    ],

    techStack: {
      frontend: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Markdown AST Compiler", "Lucide Icons"],
      architecture: ["Client-Side Validation Engine", "LocalStorage Draft Sync", "Export Pipelines"],
      deployment: ["Vercel Edge Platform"]
    },

    technicalAdvantages: [
      {
        title: "Standardized 6-Pillar PRD Engineering Specification Architecture",
        desc: "Enforces a structured framework: Problem Statement & Value Proposition, User Personas & Edge Cases, Functional Requirements, Non-Functional Requirements (NFR), Architecture Schemas, and Acceptance Criteria (DoD).",
        icon: "las la-layer-group"
      },
      {
        title: "Client-Side Markdown AST Compiler & Jira Exporter",
        desc: "Transforms interactive form data into formatted GitHub Markdown, Notion-ready text, or structured Jira issue descriptions with one click.",
        icon: "las la-file-export"
      },
      {
        title: "Real-Time Spec Completeness & Edge Case Validator",
        desc: "Calculates an engineering readiness score based on telemetry definition, security considerations, roll-back plans, and error states.",
        icon: "las la-check-circle"
      },
      {
        title: "Zero-Data-Loss LocalStorage Autosave Engine",
        desc: "Continuously saves draft specifications in the browser with revision timestamps, allowing developers to resume drafting without cloud account dependencies.",
        icon: "las la-save"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Step-by-Step Interactive Spec Wizard with Exemplars",
        desc: "Includes battle-tested exemplar text and prompts from leading tech companies, helping developers write clear, non-ambiguous requirements.",
        icon: "las la-magic"
      },
      {
        title: "Sticky Progress Outliner with Jump Navigation",
        desc: "A floating sidebar shows real-time section completion badges and allows instant jumping between PRD sections.",
        icon: "las la-list-ul"
      },
      {
        title: "Interactive Definition of Done (DoD) Checklist Matrix",
        desc: "Interactive checkboxes covering unit test coverage, load testing thresholds, telemetry logging, and security compliance before code rollout.",
        icon: "las la-tasks"
      },
      {
        title: "Distraction-Free Focus Mode Layout",
        desc: "Clean, distraction-free typography with toggleable guide hints to enable deep, uninterrupted drafting sessions.",
        icon: "las la-desktop"
      }
    ],

    keyModules: [
      { name: "Executive Summary & Problem Framework", desc: "Clarifies core problem statements, target personas, and business value drivers." },
      { name: "Functional & Non-Functional Matrix", desc: "Structures user stories, edge cases, SLA latencies, and scalability metrics." },
      { name: "Engineering DoD Checklist", desc: "Pre-launch checklists covering test coverage, observability, and rollback steps." },
      { name: "Instant Markdown & Jira Exporter", desc: "One-click export ready for GitHub Repositories, Notion Pages, and Jira Boards." }
    ]
  }
};

// Global helper to get all project IDs
const ALL_PROJECT_IDS = Object.keys(PROJECTS_DATA);
