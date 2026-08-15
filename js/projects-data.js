/**
 * ============================================================================
 * ZIN OO PORTFOLIO - CENTRALIZED PROJECTS KNOWLEDGE BASE & SPECS
 * Contains detailed architectural, technical advantages, and UI/UX specs
 * for all 9 featured engineering projects.
 * ============================================================================
 */

const PROJECTS_DATA = {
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

    // Technical Advantages (နည်းပညာဆိုင်ရာ အားသာချက်များ)
    technicalAdvantages: [
      {
        title: "Decoupled Architecture with Next.js 15 & Laravel 11",
        titleMm: "Next.js 15 နှင့် Laravel 11 ခွဲထုတ်တည်ဆောက်ထားသော Decoupled Architecture",
        desc: "Combines React Server Components (RSC) and client-side streaming for sub-second UI rendering with Laravel 11's robust, secure, and battle-tested transactional REST API backend.",
        descMm: "UI ပိုင်းအတွက် Next.js 15 RSC ဖြင့် အလွန်မြန်ဆန်သော Render speed ရရှိစေပြီး Backend တွင် Transactional integrity မြင့်မားသော Laravel 11 API ကို Decoupled ချိတ်ဆက်ထားပါသည်။",
        icon: "las la-cubes"
      },
      {
        title: "Partitioned MySQL & Multi-Tier Redis Caching",
        titleMm: "Database Partitioning နှင့် Multi-Tier Redis Caching စနစ်",
        desc: "High-volume tables (General Ledger vouchers, Audit logs, Inventory movements) use range partitioning by fiscal year/month. Frequently accessed master records and exchange rates are cached in Redis with sub-millisecond invalidation pipelines.",
        descMm: "Audit log များနှင့် Ledger စာရင်းအမြောက်အများကို Fiscal year အလိုက် MySQL Partitioning ပြုလုပ်ထားပြီး Master data များကို Redis Caching ဖြင့် Latency < 25ms အတွင်း ထိန်းထားပါသည်။",
        icon: "las la-database"
      },
      {
        title: "ACID Transaction Locks & Concurrency Control",
        titleMm: "ACID Transaction Isolation နှင့် Concurrency Lock စနစ်",
        desc: "Pessimistic and optimistic locking mechanisms prevent race conditions and duplicate allocations during simultaneous multi-warehouse stock fulfillment and balance deductions.",
        descMm: "ဂိုဒေါင်အများအပြားမှ ပစ္စည်းထုတ်ယူမှုနှင့် ငွေစာရင်းရှင်းတမ်းများ တပြိုင်နက်ဖြစ်ပွားရာတွင် Balance မလွဲချော်စေရန် ACID Locking logic ဖြင့် တိကျစွာ ထိန်းချုပ်ထားပါသည်။",
        icon: "las la-shield-alt"
      },
      {
        title: "Event-Driven Approval Workflows & Async Queues",
        titleMm: "Event-Driven Dynamic Approval Workflows နှင့် Background Queues",
        desc: "Configurable multi-tier authorization hierarchy (e.g., Department Head -> Finance Controller -> Managing Director) executed via state-machine pattern with Laravel Horizon queue workers processing notifications and ledger postings asynchronously.",
        descMm: "ဌာနအလိုက် အဆင့်ဆင့် အတည်ပြုချက် (Approval Matrix) များကို Dynamic State Machine ဖြင့် တည်ဆောက်ထားပြီး Queue worker များဖြင့် နောက်ကွယ်မှ အလုပ်လုပ်စေပါသည်။",
        icon: "las la-network-wired"
      }
    ],

    // UI/UX Advantages (UI/UX ဒီဇိုင်းဆိုင်ရာ အားသာချက်များ)
    uiUxAdvantages: [
      {
        title: "High-Density Data Ergonomics with Virtual Scrolling",
        titleMm: "အချက်အလက်သိပ်သည်းမှုမြင့်မားသော Data Grid နှင့် Virtual Scrolling",
        desc: "Optimized for accounting professionals who process hundreds of rows daily. Implements virtual scrolling for 10,000+ line vouchers without DOM bloat, customizable columns, and instant pinned totals.",
        descMm: "စာရင်းအင်းသမားများအတွက် စာရင်းပေါင်း သောင်းနှင့်ချီရှိသော်လည်း DOM နှေးကွေးမှုမရှိဘဲ ချောမွေ့စွာ Scroll လုပ်နိုင်သော Virtualized Data Grid စနစ် ထည့်သွင်းထားပါသည်။",
        icon: "las la-table"
      },
      {
        title: "Keyboard-First Shortcuts & Command Palette (Ctrl+K)",
        titleMm: "Keyboard-First Shortcuts နှင့် အမြန်ရှာဖွေနိုင်သော Command Palette (Ctrl+K)",
        desc: "Power users can navigate menus, trigger new vouchers, approve pending requests, and search customer records entirely via keyboard shortcuts without touching the mouse.",
        descMm: "Mouse မကိုင်ဘဲ Keyboard တင်ဖြင့် စာရင်းအသစ်ဖွင့်ခြင်း၊ Approval ပေးခြင်း၊ Search လုပ်ခြင်းများကို Ctrl+K Command Palette ဖြင့် စက္ကန့်ပိုင်းအတွင်း ဆောင်ရွက်နိုင်ပါသည်။",
        icon: "las la-keyboard"
      },
      {
        title: "Contextual Drawers & Non-Blocking Side-Sheets",
        titleMm: "Contextual Side-Sheet Drawers ဖြင့် အလုပ်မပြတ်သော လုပ်ငန်းစဉ်",
        desc: "Secondary lookups (supplier details, past purchase history, tax calculation breakdown) open in sleek sliding side drawers, preserving the user's primary form entry state.",
        descMm: "မူလလုပ်ဆောင်နေသော စာရင်းသွင်းစာမျက်နှာ ပျောက်မသွားဘဲ ဘေးဘက်မှ Slide ထွက်လာသော Drawer များဖြင့် Supplier အချက်အလက်နှင့် မှတ်တမ်းများကို တပြိုင်နက် ကြည့်ရှုနိုင်ပါသည်။",
        icon: "las la-columns"
      },
      {
        title: "Low-Fatigue Dark Mode & High-Contrast Light Mode",
        titleMm: "မျက်စိညောင်းညာမှု သက်သာစေသော Dark Mode နှင့် High-Contrast Light Mode",
        desc: "Engineered specifically for 8+ hour operational shifts. Uses calibrated contrast ratios (WCAG AAA compliant) that reduce eye fatigue in dark conditions while ensuring crystal clear sunlight visibility in light mode.",
        descMm: "တစ်နေ့ ၈ နာရီကျော် အလုပ်လုပ်ရသော ဝန်ထမ်းများ မျက်စိမညောင်းစေရန် သက်တောင့်သက်သာရှိသော Eye-care Dark Mode နှင့် အလင်းအမှောင် ချိန်ညှိမှု ထည့်သွင်းထားပါသည်။",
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
    demoUrl: "http://localhost:3000/dashboard",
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
        titleMm: "Terminal များအကြား WebSockets ဖြင့် Sub-Second Table Sync ပြုလုပ်ခြင်း",
        desc: "Table states (Available, Occupied, Paused, VIP, Cleaning), live timers, and bill accumulations synchronize instantly across cashier counters, floor waiter tablets, and manager dashboards via Redis Pub/Sub and WebSockets.",
        descMm: "စားပွဲတစ်ခု စဖွင့်ခြင်း၊ အချိန်ရပ်နားခြင်း သို့မဟုတ် အစားအသောက် မှာယူခြင်းများကို Cashier, Waiter Tablet နှင့် Manager Dashboard များတွင် ၁ စက္ကန့်မပြည့်မီ Real-time ပြိုင်တူ သိရှိစေပါသည်။",
        icon: "las la-bolt"
      },
      {
        title: "Precision Tiered Hourly Billing Algorithm",
        titleMm: "အချိန်ပိုင်းအလိုက် နှုန်းထားခွဲခြားတွက်ချက်နိုင်သော Tiered Billing Algorithm",
        desc: "Computes fees down to the second, dynamically transitioning between Peak/Off-Peak hourly rates, VIP membership discounts, table type premiums (e.g. Snooker vs French Billiards vs Pool), and minimum spend rules without manual staff intervention.",
        descMm: "သာမန်အချိန်နှင့် လူစည်ကားချိန် (Peak Hours) နှုန်းထားများ၊ Member လျှော့စျေးများနှင့် စားပွဲအမျိုးအစားအလိုက် ကျသင့်ငွေများကို စက္ကန့်အလိုက် အလိုအလျောက် တိကျစွာ တွက်ချက်ပေးပါသည်။",
        icon: "las la-calculator"
      },
      {
        title: "Offline-Resilient POS Architecture",
        titleMm: "အင်တာနက်ပြတ်တောက်သော်လည်း အလုပ်မပျက်သော Offline-Resilient POS စနစ်",
        desc: "Leverages browser IndexedDB caching so cashiers can continue taking orders and printing receipts even if the network drops temporarily, automatically syncing and reconciling when connectivity restores.",
        descMm: "လိုင်းကျသွားပါကလည်း IndexedDB ဖြင့် POS Order များ ပုံမှန်ရိုက်ကူးနိုင်ပြီး အင်တာနက်ပြန်ရပါက Server သို့ Auto Sync ပြုလုပ်ပေးပါသည်။",
        icon: "las la-wifi"
      },
      {
        title: "Native Hardware ESC/POS Thermal Printing & Scanner Hook",
        titleMm: "Thermal Printer နှင့် Barcode Scanner များကို Native ချိတ်ဆက်မှု",
        desc: "Direct USB/Network thermal receipt printer communication using raw ESC/POS commands for instant bill printing and direct barcode scanner event listeners for rapid snack/drink billing.",
        descMm: "ဘောင်ချာ အမြန်ထုတ်ပေးနိုင်ရန် ESC/POS Protocol ဖြင့် Thermal Printer သို့ တိုက်ရိုက် Print ပို့ပေးပြီး Barcode Scanner ဖြင့် အစားအသောက် စာရင်းသွင်းနိုင်ပါသည်။",
        icon: "las la-print"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Visual Interactive Table Floorplan & Status Matrix",
        titleMm: "စားပွဲအနေအထားများကို Visual ကြည့်ရှုနိုင်သော Live Floorplan Matrix",
        desc: "A high-visibility graphical bird's-eye layout of the club floor. Tables display glowing color-coded borders (Green for Free, Blue for Occupied, Orange for Warning, Red for Extended), active timers, and live running bills at a glance.",
        descMm: "ကလပ်တစ်ခုလုံးရှိ စားပွဲများအား ကစားနေဆဲ၊ အားလပ်နေ၊ သန့်ရှင်းရေးလုပ်နေ စသည့် အခြေအနေများကို အရောင်ခွဲခြားကာ အချိန်နှင့်တကွ မျက်စိတစ်ဆုံး မြင်သာစေသော Visual Layout ဖြစ်ပါသည်။",
        icon: "las la-th"
      },
      {
        title: "One-Touch Quick POS Order Overlay",
        titleMm: "ထိတွေ့ရလွယ်ကူပြီး အမြန်မှာယူနိုင်သော Touch-Friendly Quick POS",
        desc: "Designed for fast bartender and waiter input on touchscreens. Features large tap targets, categorized visual food/beverage grids, quantity quick-steppers, and rapid kitchen order ticket (KOT) firing.",
        descMm: "Tablet/Touchscreen များတွင် အလွယ်တကူ အသုံးပြုနိုင်ရန် ခလုတ်ကြီးကြီးများ၊ ပုံများနှင့် အစားအသောက်/အဖျော်ယမကာ အမြန်မှာယူနိုင်သော UI ပုံစံ ဖန်တီးထားပါသည်။",
        icon: "las la-mobile-alt"
      },
      {
        title: "One-Click Split, Merge & Transfer Bill Workflows",
        titleMm: "ဘေလ်ခွဲခြင်း၊ စားပွဲပြောင်းခြင်းနှင့် စားပွဲပေါင်းခြင်းများကို ၁ ချက်နှိပ်ရုံဖြင့် ပြုလုပ်နိုင်ခြင်း",
        desc: "Players switching tables or splitting bills can be handled in 2 taps with instant visual calculation and split receipt previews, eliminating checkout friction during crowded night shifts.",
        descMm: "ဧည့်သည်များ စားပွဲပြောင်းခြင်း (Transfer)၊ ဘေလ်ခွဲရှင်းခြင်း (Split) များကို အလွန်လွယ်ကူစွာ စက္ကန့်ပိုင်းအတွင်း ရှင်းလင်းပေးနိုင်ပါသည်။",
        icon: "las la-exchange-alt"
      },
      {
        title: "Visual Shift Handover & Real-Time Cash Drawer Telemetry",
        titleMm: "အဆိုင်းပြောင်း Cash Drawer ရှင်းတမ်းနှင့် ဝင်ငွေ Dashboard",
        desc: "Cashiers can perform shift handovers with automated reconciliation between physical cash in drawer, POS digital payments, credit cards, and system recorded totals.",
        descMm: "Cashier အဆိုင်းပြောင်းတိုင်း ငွေစာရင်းကွာဟမှုမရှိစေရန် Cash drawer နှင့် POS စနစ် စာရင်းကို အလိုအလျောက် ချိန်ကိုက်ပေးသော စနစ်ဖြစ်ပါသည်။",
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
    demoUrl: "http://localhost:3000/",
    repoUrl: "https://github.com/zinoo-dez",
    year: "2024 - 2025",
    role: "Principal Distributed Systems Engineer",
    overview: "A distributed, event-driven B2B2C e-commerce engine engineered to handle high transaction concurrency. Orchestrated across 14 decoupled NestJS microservices communicating via ultra-fast gRPC and Protobuf, backed by BullMQ queues, Elasticsearch search clustering, Redis cache layers, PostgreSQL, and MongoDB.",
    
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
        titleMm: "Binary gRPC ဖြင့် အလွန်မြန်ဆန်စွာ ဆက်သွယ်သော NestJS Microservices ၁၄ ခု",
        desc: "Services (Auth, Catalog, Cart, Order, Payment, Shipping, Notification, Inventory, Recommendation, Fraud Detection, Vendor Portal, Analytics, Review, API Gateway) communicate via binary Protocol Buffers, cutting network overhead by up to 70%.",
        descMm: "လုပ်ငန်းစဉ် ၁၄ ခုကို သီးခြားစီ ခွဲထုတ်ပြီး JSON အစား Binary gRPC Protobuf ဖြင့် ဆက်သွယ်ထားသဖြင့် သာမန် REST ထက် ၅ ဆ ပိုမိုမြန်ဆန်ပြီး Bandwidth အလွန်သက်သာပါသည်။",
        icon: "las la-network-wired"
      },
      {
        title: "Distributed Saga Pattern with Compensating Transactions",
        titleMm: "Saga Pattern ဖြင့် Distributed Transactions များကို စိတ်ချရစေခြင်း",
        desc: "Eliminates dual-write inconsistencies during multi-service checkouts. If payment fails or stock allocation drops, BullMQ orchestrates automated compensating transactions to rollback reserved inventory and notify the customer.",
        descMm: "ငွေချေမှု၊ ကုန်ပစ္စည်းလက်ကျန်ဖြတ်တောက်မှု စသည့် Service များအကြား အမှားအယွင်းဖြစ်ပါက Auto Rollback ပြုလုပ်ပေးသည့် Distributed Saga Pattern ဖြင့် Data Integrity ကို အပြည့်အဝ ထိန်းသိမ်းထားပါသည်။",
        icon: "las la-sync-alt"
      },
      {
        title: "Elasticsearch Faceted Search & Live Aggregation",
        titleMm: "Elasticsearch ဖြင့် စက္ကန့်ပိုင်းအတွင်း ရှာဖွေနိုင်သော Faceted Search Engine",
        desc: "Indexed across millions of product SKUs with typo-tolerant fuzzy matching, multi-attribute filtering (brand, size, price, rating), and instant synonym expansion delivering query responses under 18ms.",
        descMm: "ကုန်ပစ္စည်း သန်းနှင့်ချီရှိသော်လည်း စာလုံးပေါင်းမှားခြင်း၊ ဈေးနှုန်း/အမျိုးအစား အလိုက် Filter လုပ်ခြင်းများကို < 18ms အတွင်း ချက်ချင်း ရှာဖွေပေးနိုင်ပါသည်။",
        icon: "las la-search"
      },
      {
        title: "ML-Powered Real-Time Fraud & Velocity Detection",
        titleMm: "ML အခြေခံ Real-Time Fraud Detection နှင့် လုံခြုံရေး စနစ်",
        desc: "Analyzes checkout velocity, IP geolocation anomalies, card token mismatch patterns, and order size deviations using an integrated scoring microservice before routing to payment gateways.",
        descMm: "မသင်္ကာဖွယ် ငွေချေမှုများနှင့် Fraud အန္တရာယ်များကို Payment Gateway သို့ မရောက်မီ Machine Learning Scoring ဖြင့် ကြိုတင်စစ်ဆေး ကာကွယ်ပေးပါသည်။",
        icon: "las la-user-shield"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Zero-Latency Instant Dynamic Filtering",
        titleMm: "စာမျက်နှာ Reload မလိုဘဲ ချက်ချင်း Filter ပြုလုပ်နိုင်သော UI",
        desc: "Category, price slider, and brand filter changes update the product grid optimistically with smooth layout transitions, preserving URL state for instant sharing.",
        descMm: "ဈေးနှုန်း၊ Brand နှင့် အရွယ်အစား ရွေးချယ်မှုတိုင်းအတွက် Page reload မလိုဘဲ အချိန်နှင့်တပြေးညီ ချောမွေ့စွာ ပြောင်းလဲပြသပေးပါသည်။",
        icon: "las la-filter"
      },
      {
        title: "3-Step Frictionless Accordion Checkout",
        titleMm: "အဆင့် ၃ ဆင့်ဖြင့် အလွယ်တကူ ငွေချေနိုင်သော Seamless Checkout Flow",
        desc: "Streamlined single-page checkout flow with smart address autocomplete, saved card tokens, estimated delivery day badges, and real-time coupon validation.",
        descMm: "ဝယ်ယူသူများ အလွယ်တကူ ငွေချေနိုင်စေရန် လိပ်စာ၊ ငွေချေနည်းနှင့် အတည်ပြုခြင်း အဆင့် ၃ ဆင့်ကို မျက်နှာပြင်တစ်ခုတည်းတွင် ရှင်းလင်းစွာ စီစဉ်ထားပါသည်။",
        icon: "las la-shopping-cart"
      },
      {
        title: "Multi-Tenant Vendor Portal Command Center",
        titleMm: "ဆိုင်ရှင်များအတွက် သီးသန့် Multi-Tenant Vendor Portal Dashboard",
        desc: "Vendors get a dedicated interface with live sales graphs, inventory telemetry, batch product upload wizards, customer inquiry chats, and payout ledgers.",
        descMm: "ဆိုင်ခန်းရှင်များ မိမိတို့ဆိုင်၏ အရောင်းစာရင်း၊ ပစ္စည်းလက်ကျန်နှင့် အမြတ်ငွေများကို သီးသန့် အလွယ်တကူ စီမံခန့်ခွဲနိုင်သော Vendor Dashboard ပါဝင်ပါသည်။",
        icon: "las la-store"
      },
      {
        title: "Delightful Micro-Interactions & Flying Cart Feedback",
        titleMm: "ဆွဲဆောင်မှုရှိသော Micro-Interactions နှင့် Cart Animations",
        desc: "Features interactive add-to-cart fly animations, animated skeleton loaders to prevent layout shifts (CLS < 0.01), and non-intrusive toast notifications with undo actions.",
        descMm: "ပစ္စည်းခြင်းထဲထည့်သည့်အခါ လှုပ်ရှားသက်ဝင်သော Animation များ၊ Skeleton Loading များဖြင့် အသုံးပြုသူကို စိတ်ကျေနပ်မှု အပြည့်အဝ ပေးစွမ်းပါသည်။",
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
        titleMm: "ကမ္ဘာအနှံ့ < 45ms ဖြင့် ပွင့်နိုင်သော Edge SSG & ISR စနစ်",
        desc: "All rich markdown modules, diagrams, and code snippets are statically pre-rendered and deployed across Vercel's worldwide Edge CDN, ensuring instantaneous load times regardless of geography.",
        descMm: "စာမျက်နှာများကို Edge CDN များပေါ်တွင် Pre-render လုပ်ထားသောကြောင့် ကမ္ဘာ့မည်သည့်နေရာမှမဆို စက္ကန့်ပိုင်းအတွင်း လျင်မြန်စွာ ဖွင့်ဖတ်နိုင်ပါသည်။",
        icon: "las la-globe"
      },
      {
        title: "Real-Time KaTeX Mathematical Matrix Visualizer",
        titleMm: "AI သင်္ချာဖော်မြူလာများကို တွက်ချက်ပြသပေးသော KaTeX Visualizer",
        desc: "Client-side KaTeX engine renders complex LoRA rank adaptation formulas ($W = W_0 + B \\times A$), attention scaling vectors, and token perplexity curves with zero layout shift.",
        descMm: "AI ၏ ရှုပ်ထွေးသော သင်္ချာဖော်မြူလာများနှင့် Matrix တွက်ချက်မှုများကို Client ပေါ်တွင် တိုက်ရိုက် လှပစွာ တွက်ချက် ဖော်ပြပေးပါသည်။",
        icon: "las la-calculator"
      },
      {
        title: "Interactive Multi-Agent Graph Simulator",
        titleMm: "Multi-Agent AI စနစ်များ၏ အလုပ်လုပ်ပုံကို စမ်းသပ်နိုင်သော Interactive Graph Simulator",
        desc: "Simulates Directed Acyclic Graph (DAG) task dispatching, agent-to-agent reflection loops, and state memory passing in real-time in the browser using Web Workers.",
        descMm: "AI Agent အချင်းချင်း ဆက်သွယ်အလုပ်လုပ်ပုံ (Agentic Workflow) ကို Browser ထဲတွင် Web Workers ဖြင့် Live Simulator စမ်းသပ်နိုင်ပါသည်။",
        icon: "las la-project-diagram"
      },
      {
        title: "SEO-Optimized Semantic Markdown Engine with Structured Data",
        titleMm: "SEO စွမ်းဆောင်ရည်မြင့်မားသော Semantic Markdown & JSON-LD",
        desc: "Comprehensive JSON-LD article schemas, semantic HTML5 headings, and OpenGraph social card generators ensure optimal Google search indexing for AI engineering terms.",
        descMm: "AI နှင့် ပတ်သက်သော ရှာဖွေမှုများတွင် Google ၌ ထိပ်ဆုံးမှ တက်လာစေရန် Semantic HTML နှင့် JSON-LD Schema များကို စနစ်တကျ ထည့်သွင်းထားပါသည်။",
        icon: "las la-search"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Cognitive Dark-First Design (WCAG AAA)",
        titleMm: "စာဖတ်ရသက်သောင့်သက်သာရှိပြီး မျက်စိမညောင်းသော Dark-First Design",
        desc: "Carefully calibrated color palette with deep obsidian backgrounds, high-readability Fira Code monospace fonts, and syntax-highlighted code blocks designed for long hours of technical study.",
        descMm: "ရှည်လျားသော နည်းပညာဆောင်းပါးများကို အချိန်အကြာကြီး ဖတ်ရှုရာတွင် မျက်စိမညောင်းစေရန် အကောင်းဆုံး Dark Theme စနစ်ဖြင့် ဒီဇိုင်းဆွဲထားပါသည်။",
        icon: "las la-moon"
      },
      {
        title: "Sticky Table of Contents with Reading Progress Indicator",
        titleMm: "ဖတ်ရှုနေသည့် အခန်းကို အလွယ်တကူ သိရှိနိုင်သော Sticky TOC & Progress Bar",
        desc: "Smooth scroll tracking dynamically highlights the active subsection while a top linear progress bar informs the developer of their progress through the guide.",
        descMm: "စာဖတ်နေစဉ် မည်သည့်အခန်းသို့ ရောက်ရှိနေသည်ကို ဘေးဘက် Sticky TOC နှင့် အပေါ်ဘက် Progress bar တို့ဖြင့် အမြဲတစေ ပြသပေးပါသည်။",
        icon: "las la-list-ol"
      },
      {
        title: "One-Click Multi-Language Code Snippet Copy & Tab Switcher",
        titleMm: "Python / TypeScript / Bash ကုဒ်များကို ၁ ချက်နှိပ်ရုံဖြင့် ကူးယူနိုင်ခြင်း",
        desc: "Switch between Python (PyTorch/Transformers), TypeScript (LangChain/Vercel AI SDK), and Bash CLI commands seamlessly with visual feedback.",
        descMm: "မိမိနှစ်သက်ရာ Programming Language (Python, TS, Shell) အလိုက် Code များကို Tab ပြောင်းဖတ်နိုင်ပြီး 1-Click Copy ကူးယူနိုင်ပါသည်။",
        icon: "las la-code"
      },
      {
        title: "Visual Architecture Flowcharts with Hover Zoom",
        titleMm: "ရှင်းလင်းမြင်သာသော စနစ်တည်ဆောက်ပုံ Flowcharts များ",
        desc: "Crisp vector diagrams illustrating tokenization pipelines, KV caching memory flows, and data deduplication stages with interactive zoom on click.",
        descMm: "LLM စနစ်များ၏ Data စီးဆင်းပုံများကို နားလည်ရလွယ်ကူစေသော Vector Diagrams များဖြင့် ထည့်သွင်းပြသထားပါသည်။",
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
        titleMm: "Browser ထဲတွင် ကွန်ရက်အခြေအနေများကို တိကျစွာ စမ်းသပ်နိုင်သော Simulation Engine",
        desc: "Simulates network latency, packet loss, worker concurrency, and database replication lag with real-time throughput/bottleneck metric tracking.",
        descMm: "Server များအကြား Data စီးဆင်းမှု၊ Network ကျပ်တည်းမှုနှင့် Replication Lag များကို Browser ထဲတွင် Live စမ်းသပ်လေ့လာနိုင်ပါသည်။",
        icon: "las la-cogs"
      },
      {
        title: "60 FPS Hardware-Accelerated SVG/Canvas Animation Layer",
        titleMm: "၆၀ FPS ချောမွေ့စွာ ပြသနိုင်သော Canvas & SVG Animation",
        desc: "Renders hundreds of moving data packets, queue buffers, and node status pulses with smooth 60fps performance without draining CPU or memory.",
        descMm: "Data Packet များ စီးဆင်းပုံကို CPU ဝန်မပိစေဘဲ ချောမွေ့သော 60fps Animation ဖြင့် သရုပ်ဖော်ပြသပေးပါသည်။",
        icon: "las la-tachometer-alt"
      },
      {
        title: "Modular Distributed Architecture Pattern Library",
        titleMm: "နာမည်ကျော် Distributed Architecture Patterns များ စုစည်းမှု",
        desc: "Structured patterns covering CQRS, Event Sourcing, CAP Theorem trade-offs, Sharding Hash Rings, and Rate Limiters (Token Bucket vs Leaky Bucket).",
        descMm: "ကမ္ဘာ့အဆင့်မီ System Design Patterns များကို သီအိုရီရော လက်တွေ့ပါ နှိုင်းယှဉ်လေ့လာနိုင်အောင် စုစည်းပေးထားပါသည်။",
        icon: "las la-sitemap"
      },
      {
        title: "Zero-Dependency Lightweight State Management",
        titleMm: "ပေါ့ပါးမြန်ဆန်သော State Management စနစ်",
        desc: "Built with pure TypeScript deterministic reducers, ensuring instant simulation resets, pause/resume state tracking, and repeatable step execution.",
        descMm: "Simulator ၏ အခြေအနေများကို အချိန်မရွေး ရပ်တန့်ခြင်း၊ ရှေ့တိုးနောက်ဆုတ် ပြုလုပ်ခြင်းများကို တိကျစွာ ထိန်းချုပ်နိုင်ပါသည်။",
        icon: "las la-code-branch"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Step-by-Step Interactive Visual Debugger Controls",
        titleMm: "Play, Pause, Step Next ဖြင့် တစ်ဆင့်ချင်း လေ့လာနိုင်သော Debugger UI",
        desc: "Engineers can play, pause, slow down, or step through architectural message flows one packet at a time to deeply understand system failure states.",
        descMm: "Play, Pause, Slow-motion ခလုတ်များဖြင့် System တစ်ခုချင်းစီ၏ အလုပ်လုပ်ပုံကို အသေးစိတ် တစ်ဆင့်ချင်း စိတ်ကြိုက် စမ်းသပ်နိုင်ပါသည်။",
        icon: "las la-play-circle"
      },
      {
        title: "Live Parameter Tuning Sliders with Instant Metric Feedback",
        titleMm: "Parameter များကို အချိန်နှင့်တပြေးညီ ပြောင်းလဲစမ်းသပ်နိုင်သော Sliders",
        desc: "Drag sliders to increase traffic from 1,000 to 1,000,000 req/s, adjust cache TTL, or add database replicas, and watch how system bottlenecks shift dynamically.",
        descMm: "Traffic ပမာဏ၊ Cache သက်တမ်းနှင့် Server အရေအတွက်တို့ကို Slider ဆွဲ၍ ချက်ချင်း ပြောင်းလဲပြီး System ခံနိုင်ရည်ကို စမ်းသပ်နိုင်ပါသည်။",
        icon: "las la-sliders-h"
      },
      {
        title: "Monolith vs Microservices Side-by-Side Trade-off Visualizer",
        titleMm: "Monolith နှင့် Microservices အားသာချက်/အားနည်းချက် နှိုင်းယှဉ်ပြသမှု",
        desc: "Visual comparative matrices showing latency, maintenance complexity, deployment velocity, and cost trade-offs between architectural paradigms.",
        descMm: "စနစ်နှစ်ခု၏ ကုန်ကျစရိတ်၊ ရှုပ်ထွေးမှုနှင့် စွမ်းဆောင်ရည် ကွာခြားချက်များကို ဇယားများဖြင့် မျက်ဝါးထင်ထင် နှိုင်းယှဉ်ပြသထားပါသည်။",
        icon: "las la-balance-scale"
      },
      {
        title: "Clean Modern Blueprint Aesthetic",
        titleMm: "အင်ဂျင်နီယာဆန်ပြီး သပ်ရပ်လှပသော Blueprint ဒီဇိုင်း",
        desc: "Designed with an engineering blueprint motif featuring grid overlays, neon trace paths, and high-legibility tech typography.",
        descMm: "System Architect များ သဘောကျစေမည့် နည်းပညာဆန်ဆန် Blueprint Grid ဒီဇိုင်းနှင့် Neon Highlights များဖြင့် တန်ဆာဆင်ထားပါသည်။",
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
        titleMm: "Browser ထဲတွင် Protobuf Syntax ကို စစ်ဆေးပေးသော AST Compiler",
        desc: "Parses `.proto` files in real-time, validating syntax errors, missing package declarations, and mismatched field types instantly without requiring server roundtrips.",
        descMm: "Server သို့ ပို့စရာမလိုဘဲ Browser ထဲတွင် `.proto` ဖိုင်များကို အချိန်နှင့်တပြေးညီ Parse လုပ်ပြီး Syntax အမှားများကို ချက်ချင်း ထောက်ပြပေးပါသည်။",
        icon: "las la-terminal"
      },
      {
        title: "Dynamic Form Generator from Protobuf RPC Definitions",
        titleMm: "Protobuf သတ်မှတ်ချက်မှ Form Input များကို အလိုအလျောက် ထုတ်ပေးခြင်း",
        desc: "Inspects RPC request message schemas and automatically builds intuitive input forms for complex nested messages, repeated arrays, and enum dropdowns.",
        descMm: "RPC method ရွေးလိုက်ရုံဖြင့် လိုအပ်သော Parameter များကို ထည့်သွင်းနိုင်သည့် Input Form များကို Auto Generate လုပ်ပေးပါသည်။",
        icon: "las la-edit"
      },
      {
        title: "Support for All 4 gRPC Streaming Patterns",
        titleMm: "gRPC Streaming ပုံစံ ၄ မျိုးလုံးကို စမ်းသပ်နိုင်ခြင်း",
        desc: "Simulates Unary RPC, Server Streaming, Client Streaming, and Bidirectional Streaming calls with visual message frame logs and packet timeline inspectors.",
        descMm: "Unary သာမက Server Streaming, Client Streaming နှင့် Bidirectional Streaming များကို Frame အလိုက် မျက်ဝါးထင်ထင် စမ်းသပ်နိုင်ပါသည်။",
        icon: "las la-stream"
      },
      {
        title: "Polyglot Client Code Generator",
        titleMm: "Language မျိုးစုံအတွက် Client Code အလွယ်တကူ ထုတ်ယူနိုင်ခြင်း",
        desc: "Generates production-ready gRPC client boilerplates in Go, TypeScript/Node.js, Python, Java, C#, and Rust with proper error handling and metadata headers.",
        descMm: "Go, TypeScript, Python စသည့် Programming Languages ၆ မျိုးအတွက် Client Code များကို 1-Click ဖြင့် အသင့်ထုတ်ယူ အသုံးပြုနိုင်ပါသည်။",
        icon: "las la-file-code"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Dual-Pane Professional Studio Workspace",
        titleMm: "ဘယ်/ညာ ခွဲခြားထားသော Professional Studio Workspace",
        desc: "Left side features a Monaco code editor with syntax highlighting for `.proto` definitions; right side hosts the interactive invocation panel, response payload viewer, and latency charts.",
        descMm: "ဘယ်ဘက်တွင် Proto Editor နှင့် ညာဘက်တွင် Live API Tester ကို စနစ်တကျ ယှဉ်တွဲပြသထားသောကြောင့် အလုပ်လုပ်ရ အလွန်သွက်လက်စေပါသည်။",
        icon: "las la-columns"
      },
      {
        title: "JSON / Protobuf Raw Hex Switcher",
        titleMm: "JSON နှင့် Raw Binary ကြည့်ရှုနိုင်သော Data View Switcher",
        desc: "Inspect payloads in formatted JSON or inspect the actual binary wire representation to understand byte-level serialization efficiency.",
        descMm: "Response ရလဒ်များကို လူဖတ်ရလွယ်ကူသော JSON ဖြင့်သော်လည်းကောင်း၊ Binary Wire Format ဖြင့်သော်လည်းကောင်း စိတ်ကြိုက် ပြောင်းလဲကြည့်ရှုနိုင်ပါသည်။",
        icon: "las la-eye"
      },
      {
        title: "History & Collection Presets Management",
        titleMm: "စမ်းသပ်ခဲ့သော API Call မှတ်တမ်းများကို သိမ်းဆည်းနိုင်ခြင်း",
        desc: "Save frequently used RPC calls into organized collections and recall past request payloads from local history with one click.",
        descMm: "စမ်းသပ်ထားသော Request များကို Collections အလိုက် သိမ်းဆည်းပြီး ပြန်လည်အသုံးပြုနိုင်ပါသည်။",
        icon: "las la-history"
      },
      {
        title: "cURL & gRPCurl CLI Export Integration",
        titleMm: "gRPCurl CLI Commands များကို ချက်ချင်း Export ထုတ်နိုင်ခြင်း",
        desc: "Export active payloads into copy-pasteable `grpcurl` commands with all metadata headers pre-formatted for terminal debugging.",
        descMm: "Terminal တွင် တိုက်ရိုက် run နိုင်သော `grpcurl` CLI command များကို အသင့် Generate လုပ်ပေးပါသည်။",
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
        titleMm: "ကမ္ဘာအနှံ့ < 30ms ဖြင့် မြန်ဆန်သော Edge Cache & Brotli Compression",
        desc: "Utilizes HTTP Cache-Control `s-maxage=86400, stale-while-revalidate=604800` headers across edge servers, delivering instant responses with minimal origin hits.",
        descMm: "ကမ္ဘာ့ Edge Server များတွင် Cache သိမ်းဆည်းထားပြီး Brotli Compression ဖြင့် ချုံ့ထားသောကြောင့် ကမ္ဘာအနှံ့ Latency < 30ms ဖြင့် အလွန်မြန်ဆန်ပါသည်။",
        icon: "las la-bolt"
      },
      {
        title: "Granular Field Filtering Query Parameter Engine",
        titleMm: "မိမိလိုချင်သော Field များကိုသာ ရွေးထုတ်နိုင်သော Query Engine",
        desc: "Supports `?fields=name,capital,currencies,population` to strip unnecessary JSON payload data, reducing network transfer sizes by up to 90% for mobile clients.",
        descMm: "`?fields=` parameter ဖြင့် မိမိအသုံးပြုလိုသော Data ကိုသာ သီးသန့် ရွေးထုတ်နိုင်သဖြင့် Mobile App များအတွက် Data ပမာဏ ၉၀% အထိ သက်သာစေပါသည်။",
        icon: "las la-filter"
      },
      {
        title: "Fuzzy Multi-Attribute Search & GeoJSON Coordinates",
        titleMm: "နာမည်၊ မြို့တော်၊ ငွေကြေးအလိုက် အမြန်ရှာနိုင်သော Search စနစ်",
        desc: "Instant search matching country common names, official names, ISO 3166-1 alpha-2/alpha-3 codes, capital cities, and calling codes.",
        descMm: "နိုင်ငံအမည်၊ နိုင်ငံကုဒ်၊ မြို့တော် သို့မဟုတ် အသုံးပြုသော ငွေကြေးဖြင့် လျင်မြန်စွာ ရှာဖွေနိုင်ပါသည်။",
        icon: "las la-search"
      },
      {
        title: "Zero-Downtime Static Dataset Compilation",
        titleMm: "အမြဲတမ်း အသုံးပြုနိုင်သော High-Availability Dataset",
        desc: "Compiled statically at build time with automated schema validation tests to ensure zero null-pointer exceptions in consuming applications.",
        descMm: "Data အချက်အလက်များ တိကျမှန်ကန်စေရန် Build time တွင် Schema စစ်ဆေးပြီး အမြဲတမ်း အသုံးပြုနိုင်အောင် တည်ဆောက်ထားပါသည်။",
        icon: "las la-shield-alt"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Interactive World Map with Instant Vector Highlighting",
        titleMm: "Hover လုပ်ရုံဖြင့် နိုင်ငံအချက်အလက်များကို ပြသပေးသော Interactive Map",
        desc: "Hovering over interactive vector country shapes highlights geographical borders and opens an instant statistical card with flag, capital, and population.",
        descMm: "မြေပုံပေါ်တွင် နိုင်ငံများကို Mouse တင်ရုံဖြင့် မြို့တော်၊ လူဦးရေနှင့် အလံတို့ကို ချက်ချင်း ကြည့်ရှုနိုင်ပါသည်။",
        icon: "las la-globe-americas"
      },
      {
        title: "Live Interactive API Request Builder & Response Formatter",
        titleMm: "Code ရေးစရာမလိုဘဲ API ကို စမ်းသပ်နိုင်သော Live API Builder",
        desc: "Developers can toggle endpoint filters with checkboxes and see real-time syntax-highlighted JSON responses alongside instant copyable `fetch()` and `cURL` snippets.",
        descMm: "Endpoint များကို Checkbox ဖြင့် ရွေးချယ်စမ်းသပ်နိုင်ပြီး `fetch()` နှင့် `cURL` ကုဒ်များကို 1-Click ဖြင့် အလွယ်တကူ Copy ကူးယူနိုင်ပါသည်။",
        icon: "las la-terminal"
      },
      {
        title: "Instant Multi-Filter Sidebar with Continent Badges",
        titleMm: "တိုက်ကြီးများအလိုက် အလွယ်တကူ ခွဲခြားကြည့်ရှုနိုင်သော Sidebar",
        desc: "Filter by Africa, Americas, Asia, Europe, and Oceania with instant counts and flag icons without full-page reloads.",
        descMm: "အာရှ၊ ဥရောပ၊ အာဖရိက စသည့် တိုက်ကြီးများအလိုက် တစ်ချက်နှိပ်ရုံဖြင့် ချက်ချင်း စစ်ထုတ်ကြည့်ရှုနိုင်ပါသည်။",
        icon: "las la-th-large"
      },
      {
        title: "Responsive Clean Visual Cards with Flag SVGs",
        titleMm: "ကြည်လင်ပြတ်သားသော Vector Flag SVGs နှင့် သပ်ရပ်သော Card UI",
        desc: "High-resolution SVG flag rendering ensures crisp visual display on Retina screens alongside population bar indicators.",
        descMm: "Retina မျက်နှာပြင်များပေါ်တွင်ပါ ဝါးမသွားသော Vector အလံပုံများနှင့် သပ်ရပ်လှပသော Card Layout ဖြင့် ဖန်တီးထားပါသည်။",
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
        titleMm: "GraphQL Schema များကို Browser ထဲတွင် Parse လုပ်ပေးသော AST Engine",
        desc: "Parses raw GraphQL schema strings or live endpoint introspection JSON into structured type definitions, relationships, directives, and scalar types entirely in the browser.",
        descMm: "GraphQL Schema (.graphql) ဖိုင်များကို Browser ထဲတွင် တိုက်ရိုက်ဖတ်ရှုပြီး Type များ၊ ချိတ်ဆက်မှုများကို ဖော်ထုတ်ပေးပါသည်။",
        icon: "las la-project-diagram"
      },
      {
        title: "Force-Directed Relational Graph Layout Algorithm",
        titleMm: "D3 Force Simulation ဖြင့် Type ချိတ်ဆက်မှုများကို ကွန်ရက်သဖွယ် ပြသခြင်း",
        desc: "Renders schema types and query relationships as an interactive force-directed node network with spring physics, collision detection, and zoom/pan viewport navigation.",
        descMm: "Database/API Entity များ အချင်းချင်း မည်သို့ ချိတ်ဆက်ထားသည်ကို D3 Physics Simulation ဖြင့် အပြန်အလှန် လှုပ်ရှားနိုင်သော Node Network အဖြစ် ပြသပေးပါသည်။",
        icon: "las la-sitemap"
      },
      {
        title: "Point-and-Click Visual Query & Mutation Generator",
        titleMm: "Click နှိပ်ရုံဖြင့် GraphQL Query နှင့် Mutation များကို အလိုအလျောက် ရေးသားပေးခြင်း",
        desc: "Clicking on schema fields dynamically generates syntactically valid GraphQL queries with proper variable declarations, nested selections, and fragment arguments.",
        descMm: "လိုချင်သော Field များကို Checkbox နှိပ်လိုက်ရုံဖြင့် တိကျမှန်ကန်သော GraphQL Query များကို Monaco Editor ထဲသို့ အလိုအလျောက် ရေးပေးပါသည်။",
        icon: "las la-mouse-pointer"
      },
      {
        title: "Real-Time Query Complexity & Depth Analyzer",
        titleMm: "Query ရှုပ်ထွေးမှုနှင့် Depth ကို ကြိုတင်စစ်ဆေးပေးသော Analyzer",
        desc: "Evaluates query depth and circular reference risks before executing, preventing denial-of-service (DoS) attacks on backend GraphQL resolvers.",
        descMm: "Backend Server များ ဝန်ပိမသွားစေရန် Query ၏ Depth နှင့် ကုန်ကျစရိတ်ကို ကြိုတင်တွက်ချက် သတိပေးပေးပါသည်။",
        icon: "las la-tachometer-alt"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Interactive Pannable & Zoomable Schema Node Map",
        titleMm: "Zoom ဆွဲနိုင်၊ ရွှေ့နိုင်သော Schema Node Map",
        desc: "Engineers can drag nodes, pin critical entities, search specific types, and filter root Query/Mutation/Subscription branches effortlessly.",
        descMm: "Node များကို ဆွဲရွှေ့ခြင်း၊ အရေးကြီးသော Entity များကို Pin ထောက်ထားခြင်းနှင့် Zoom ဆွဲကြည့်ရှုခြင်းများ ပြုလုပ်နိုင်ပါသည်။",
        icon: "las la-expand-arrows-alt"
      },
      {
        title: "Type Inspector Sidebar with Deprecation Notices",
        titleMm: "Type အသေးစိတ်နှင့် Deprecated ဖြစ်မှုများကို ပြသပေးသော Drawer",
        desc: "Clicking any node reveals a detailed inspector showing field descriptions, arguments, return types, and `@deprecated` tags.",
        descMm: "Type တစ်ခုချင်းစီ၏ Field များ၊ Description များနှင့် သတိပေးချက်များကို ရှင်းလင်းစွာ ကြည့်ရှုနိုင်သော Sidebar ဖြစ်ပါသည်။",
        icon: "las la-info-circle"
      },
      {
        title: "Monaco GraphQL Playground with Live Autocomplete",
        titleMm: "Intelligent Autocomplete ပါဝင်သော Monaco GraphQL Playground",
        desc: "Industry-standard code editor with auto-formatting, bracket matching, schema-aware auto-completion, and real-time syntax error markers.",
        descMm: "VS Code ကဲ့သို့ အစွမ်းထက်သော Monaco Editor ဖြင့် Query ရေးသားရာတွင် Autocomplete နှင့် Syntax highlighting အပြည့်အဝ ရရှိစေပါသည်။",
        icon: "las la-code"
      },
      {
        title: "One-Click Query & Mock Response Sharing",
        titleMm: "Query များနှင့် Schema များကို အလွယ်တကူ မျှဝေနိုင်ခြင်း",
        desc: "Generates compressed shareable URLs encoding the current schema and query state, allowing teams to collaborate on schema designs instantly.",
        descMm: "မိမိရေးဆွဲထားသော Schema နှင့် Query များကို URL အဖြစ် 1-Click ဖြင့် အခြားသူများသို့ ချက်ချင်း Share နိုင်ပါသည်။",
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
        titleMm: "စံသတ်မှတ်ချက်ပြည့်မီသော ၆ ပိုင်းပါ Product Specification Architecture",
        desc: "Enforces a structured framework: Problem Statement & Value Proposition, User Personas & Edge Cases, Functional Requirements, Non-Functional Requirements (NFR), Architecture Schemas, and Acceptance Criteria (DoD).",
        descMm: "Software တည်ဆောက်ရာတွင် လိုအပ်သော ပြဿနာဖြေရှင်းချက်၊ Functional/Non-Functional လိုအပ်ချက်များနှင့် စံနှုန်းများကို စနစ်တကျ ရေးသားနိုင်သော Framework ဖြစ်ပါသည်။",
        icon: "las la-layer-group"
      },
      {
        title: "Client-Side Markdown AST Compiler & Jira Exporter",
        titleMm: "Markdown နှင့် Jira Format သို့ ချက်ချင်း ပြောင်းလဲပေးသော Compiler",
        desc: "Transforms interactive form data into formatted GitHub Markdown, Notion-ready text, or structured Jira issue descriptions with one click.",
        descMm: "ရေးသားထားသော PRD များကို GitHub Markdown သို့မဟုတ် Jira Ticket အဖြစ် ၁ ချက်နှိပ်ရုံဖြင့် အသင့်ပြောင်းလဲ Copy ယူနိုင်ပါသည်။",
        icon: "las la-file-export"
      },
      {
        title: "Real-Time Spec Completeness & Edge Case Validator",
        titleMm: "PRD ပြည့်စုံမှုနှင့် လိုအပ်ချက်များကို အချိန်နှင့်တပြေးညီ စစ်ဆေးပေးသော စနစ်",
        desc: "Calculates an engineering readiness score based on telemetry definition, security considerations, roll-back plans, and error states.",
        descMm: "ရေးသားထားသော စာရွက်စာတမ်းတွင် လုံခြုံရေး၊ Error handling နှင့် အရေးကြီးအချက်များ ပြည့်စုံမှု ရှိမရှိ ရာခိုင်နှုန်းဖြင့် တိုင်းတာပြသပေးပါသည်။",
        icon: "las la-check-circle"
      },
      {
        title: "Zero-Data-Loss LocalStorage Autosave Engine",
        titleMm: "ရေးလက်စ စာမူများ ပျောက်မသွားစေရန် Auto-save စနစ်",
        desc: "Continuously saves draft specifications in the browser with revision timestamps, allowing developers to resume drafting without cloud account dependencies.",
        descMm: "ရေးသားနေစဉ် အင်တာနက်ပြတ်ခြင်း သို့မဟုတ် Browser ပိတ်သွားပါကလည်း မူလစာမူများ မပျောက်စေရန် အလိုအလျောက် သိမ်းဆည်းပေးထားပါသည်။",
        icon: "las la-save"
      }
    ],

    uiUxAdvantages: [
      {
        title: "Step-by-Step Interactive Spec Wizard with Exemplars",
        titleMm: "ဥပမာများပါဝင်သော အဆင့်ဆင့် ရေးသားနိုင်သည့် Spec Wizard",
        desc: "Includes battle-tested exemplar text and prompts from leading tech companies, helping developers write clear, non-ambiguous requirements.",
        descMm: "ကမ္ဘာကျော် ကုမ္ပဏီများ၏ စံပြနမူနာ (Examples) များကို ဖတ်ရှုရင်း မိမိကိုယ်တိုင် လိုက်လံဖြည့်သွင်း ရေးသားနိုင်သော အလွန်အသုံးဝင်သည့် Wizard ဖြစ်ပါသည်။",
        icon: "las la-magic"
      },
      {
        title: "Sticky Progress Outliner with Jump Navigation",
        titleMm: "ပြီးမြောက်မှု ရာခိုင်နှုန်းနှင့် အမြန်သွားနိုင်သော Sticky Sidebar",
        desc: "A floating sidebar shows real-time section completion badges and allows instant jumping between PRD sections.",
        descMm: "စာမျက်နှာ၏ မည်သည့်နေရာသို့မဆို အလွယ်တကူ သွားလာနိုင်ပြီး ပြီးမြောက်သည့် ရာခိုင်နှုန်းကို ရှင်းလင်းစွာ ပြသပေးပါသည်။",
        icon: "las la-list-ul"
      },
      {
        title: "Interactive Definition of Done (DoD) Checklist Matrix",
        titleMm: "Engineering Handoff အတွက် Interactive DoD Checklist",
        desc: "Interactive checkboxes covering unit test coverage, load testing thresholds, telemetry logging, and security compliance before code rollout.",
        descMm: "Developer များသို့ လက်လွှဲမပေးမီ စစ်ဆေးရမည့် စံနှုန်းများကို Checkbox ဖြင့် စစ်ဆေးနိုင်သော Checklist ဖြစ်ပါသည်။",
        icon: "las la-tasks"
      },
      {
        title: "Distraction-Free Focus Mode Layout",
        titleMm: "အာရုံစူးစိုက်မှု ကောင်းမွန်စေသော Distraction-Free Focus Mode",
        desc: "Clean, distraction-free typography with toggleable guide hints to enable deep, uninterrupted drafting sessions.",
        descMm: "စာရိုက်ရလွယ်ကူပြီး အာရုံမပျံ့လွင့်စေမည့် သန့်ရှင်းသပ်ရပ်သော Typography နှင့် Dark Mode အပြင်အဆင် ဖြစ်ပါသည်။",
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
