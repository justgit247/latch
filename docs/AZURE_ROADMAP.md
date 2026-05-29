# Latch × Azure — Learning Roadmap (AZ-900)

This document maps each build phase to Azure concepts you'll see on **AZ-900** and in real jobs.

---

## How We'll Work

1. **Build one slice at a time** — never wire everything at once.
2. **Explain before we configure** — what the service is, why we picked it, what it costs.
3. **Use the Azure Portal first** — visual learning, then automate later.
4. **Tag everything** — project `Latch`, environment `dev` (cost tracking + cleanup).

---

## Azure Concepts Cheat Sheet

| Term | Plain English |
|---|---|
| **Subscription** | Your billing account — you already have one |
| **Resource Group** | A folder that holds related Azure resources |
| **Region** | Physical datacenter location (e.g. `eastus`) — pick one and stay consistent |
| **Serverless** | Code runs on demand; you pay per execution, not for an idle server |
| **PaaS** | Platform manages the OS/runtime; you deploy code or config |
| **Managed service** | Microsoft runs patches, scaling, backups |

---

## Phase 0 — Azure Foundation (before backend code)

**What we'll create:**

```
Subscription
└── rg-latch-dev          ← Resource Group
    ├── (later) stlatchdev        ← Storage Account (Blob)
    ├── (later) cosmos-latch-dev    ← Cosmos DB
    ├── (later) func-latch-dev      ← Function App
    ├── (later) appi-latch-dev      ← Application Insights
    └── (later) cog-latch-dev       ← Azure OpenAI + Document Intelligence
```

**AZ-900 topics:**

- Subscriptions, resource groups, tags
- Regions and availability (we start single-region)
- Azure Portal navigation

**Your action:** Confirm your subscription is active in [portal.azure.com](https://portal.azure.com).

---

## Phase 1 — Mobile Shell + Firebase Auth

**Azure involvement:** minimal (frontend only)

**AZ-900 topics:**

- Cloud models: IaaS vs PaaS vs SaaS
- Firebase Auth = SaaS (Google manages identity)

**Why Firebase first:** Faster to ship auth while you learn Azure on the backend. Phase 2 migrates to Azure AD B2C (identity as a service on Azure).

---

## Phase 2 — Blob Storage (uploads)

**Service:** Azure Blob Storage

**AZ-900 topics:**

- Storage types: Blob vs File vs Queue vs Table
- Redundancy tiers (LRS for dev — cheapest)
- Hot / Cool / Archive access tiers
- Security: encryption at rest, SAS tokens, private containers

**Latch use:** Each user gets a folder prefix: `uploads/{userId}/{fileId}.pdf`

---

## Phase 3 — Document Intelligence (OCR)

**Service:** Azure AI Document Intelligence (formerly Form Recognizer)

**AZ-900 topics:**

- Azure AI services as managed PaaS
- API keys vs Azure AD authentication
- Responsible AI basics (data stays in your region)

**Latch use:** PDF/image → structured text → sent to OpenAI

---

## Phase 4 — Azure OpenAI + Functions (AI engine)

**Services:** Azure Functions + Azure OpenAI

**AZ-900 topics:**

- Serverless compute (Consumption plan)
- Azure OpenAI vs public OpenAI (enterprise, regional, compliance)
- Key Vault for secrets (best practice)

**Latch use:** HTTP-triggered functions for summarize, flashcards, quiz, tutor chat

```
Mobile App → Function App → Azure OpenAI
                ↓
           Cosmos DB (save results)
```

---

## Phase 5 — Cosmos DB (data)

**Service:** Azure Cosmos DB (NoSQL)

**AZ-900 topics:**

- SQL vs NoSQL (when each fits)
- Request Units (RU/s) — Cosmos pricing model
- Partition keys (critical for scale + cost)

**Latch collections:**

- `users`, `materials`, `flashcards`, `quizzes`, `analytics`

---

## Phase 6 — Application Insights (observability)

**Service:** Application Insights

**AZ-900 topics:**

- Monitoring vs logging
- Alerts and dashboards
- SLA basics (uptime targets)

**Latch use:** Track function duration, failures, OpenAI token usage patterns

---

## Phase 7 — Deploy & Cost Control

**AZ-900 topics:**

- Cost Management + budgets + alerts
- Free tiers and dev cost hygiene
- Delete resource groups when experimenting

**Rule of thumb for dev:** Set a **$20–50/month budget alert** on your subscription.

---

## AZ-900 Exam Mapping

| Exam area | Latch feature |
|---|---|
| Cloud concepts | Whole architecture |
| Azure architecture | Resource groups, regions, tiers |
| Compute | Azure Functions |
| Storage | Blob Storage |
| Databases | Cosmos DB |
| Identity | Firebase → Azure AD B2C |
| AI services | OpenAI + Document Intelligence |
| Monitoring | Application Insights |
| Pricing | Budgets, consumption plans, RU/s |

---

## Next Step

Once the repo is on GitHub, we start **Phase 0 + Phase 1**:

1. Create `rg-latch-dev` in Azure Portal (I'll walk you through it)
2. Scaffold the Expo app with the Latch black-and-white design system
3. Wire Firebase Authentication

Each step includes a short "lecture note" explaining the Azure (or non-Azure) concept before you click anything.
