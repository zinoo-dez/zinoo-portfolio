# Zin Oo — Senior Full-Stack & AI Engineer Portfolio

Live Portfolio: **https://zinoo.pro**  
ATS 2-Page CV: **https://zinoo.pro/cv.html**

## Overview

Personal engineering portfolio and architectural case-study showcase highlighting production **Applied AI / LLM Systems** alongside high-concurrency **Enterprise ERP, POS, and Microservices** platforms.

### Featured Production AI Systems

| System | Domain & Architecture | Live Deployment |
| :--- | :--- | :--- |
| **VeriKnow** | Multi-tenant Enterprise Hybrid RAG (`pgvector` + BM25 RRF, cross-encoder rerank, `<800ms` Redis semantic cache, 3-LLM failover, Clerk RBAC + PII redaction) | [knowledgehelper.vercel.app](https://knowledgehelper.vercel.app) |
| **AI Examiner** | Multi-tenant Bilingual Myanmar/English Handwriting OCR & Rubric LLM Exam Grader (`10,000+` scripts/batch, `10×` faster, HITL copilot, `<200KB` offline PWA) | [exam-mm.com](https://exam-mm.com) |
| **AI Writer Studio** | 2-in-1 Multimodal Burmese SME Generative AI Studio (PAS/AIDA ad copy, 30s TikTok scripts, PNG/SVG banner export, zero-auth simulator, KPay/Wave) | [ai-mm.vercel.app](https://ai-mm.vercel.app) |
| **Abc AI** | Open-Access Production AI & LLMOps Engineering Hub (QLoRA math, deduplication, multi-agent DAGs, `<45ms` Edge TTFB) | [ai-abc.vercel.app](https://ai-abc.vercel.app) |

## Architecture

```mermaid
flowchart LR
  Visitor["Recruiter / Engineering Manager"] --> Index["index.html (Hero, Skills, Filterable Grid)"]
  Index --> QuickModal["Quick-View Modal (app.js + inert/focus trap)"]
  Index --> CaseStudy["project-details.html?id=<slug>"]
  CaseStudy --> Data["js/projects-data.js (Single Source of Truth)"]
  CaseStudy --> DetailsLogic["js/project-details.js (Problem, Flow, Decisions, Tabs)"]
  Index --> CV["cv.html (2-Page Single-Column ATS CV)"]
  CI["GitHub Actions CI"] --> Verify["scripts/verify-portfolio.mjs"]
```

## Key Technical Decisions

- **Zero-Build Static Architecture:** Vanilla ES6+, semantic HTML5, and CSS custom properties deployed directly to Vercel Edge for instant load times and zero framework upgrade churn.
- **Centralized Case-Study Store (`js/projects-data.js`):** Powers both the quick-view modal on `index.html` and the full Problem → Architecture Flow → Key Technical Decisions case study on `project-details.html`, validated automatically against DOM links in CI.
- **Accessibility & Security by Default:** `color-scheme: dark light`, `inert` background locking + focus restoration on modals, ARIA `tablist`/`tab`/`tabpanel` roles, `escapeHtml()` output sanitization, and `Object.prototype.hasOwnProperty` prototype-pollution guards.

## Local Development & Verification

```bash
# Serve locally (any static server)
python3 -m http.server 8080

# Run automated syntax, link/asset integrity, CV-sync, and security checks
node scripts/verify-portfolio.mjs
```
