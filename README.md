# Latch

**Make it stick.** — An AI-powered study companion for students who want explanations, flashcards, quizzes, and a personal tutor from their own notes.

Built as a **cloud-native** learning project on **Microsoft Azure**, with a clean black-and-white mobile experience (React Native + Expo).

---

## What Latch Does

Upload study material (PDFs, images, typed notes, scans) and get:

- Simplified explanations and chapter summaries
- AI tutor chat grounded in your material
- Auto-generated flashcards and quizzes
- Study analytics, streaks, and progress tracking

---

## Tech Stack

| Layer | Technology |
|---|---|
| Mobile app | React Native, Expo, NativeWind, TypeScript |
| Auth (Phase 1) | Firebase Authentication |
| Auth (Phase 2) | Azure AD B2C |
| API | Azure Functions (serverless) |
| File storage | Azure Blob Storage |
| Database | Azure Cosmos DB |
| OCR | Azure AI Document Intelligence |
| AI | Azure OpenAI Service |
| Monitoring | Azure Application Insights |
| Notifications | Firebase Cloud Messaging |
| Deploy | Expo EAS (Android first) |

---

## Design

Monochrome only — no accent colors. Hierarchy through typography, spacing, and weight.

- Background: `#FFFFFF` / `#FAFAFA`
- Text: `#0A0A0A` primary, `#737373` secondary
- Borders: `#E5E5E5`
- Primary button: black fill, white text

Inspired by Notion and Linear — calm, focused, premium.

---

## Project Docs

- [**Project spec (canonical reference)**](./docs/PROJECT_SPEC.md) — product, features, design system, architecture
- [Azure learning roadmap (AZ-900)](./docs/AZURE_ROADMAP.md)
- [Phase 2 — Blob Storage setup](./docs/PHASE2_BLOB_STORAGE.md)
- [Phase 3 — Document Intelligence (OCR)](./docs/PHASE3_DOCUMENT_INTELLIGENCE.md)

---

## Build Phases

1. **Foundation** — Expo app, auth, navigation, design system
2. **Upload + Storage** — Blob Storage, file picker, user folders
3. **OCR Pipeline** — Document Intelligence → extracted text
4. **AI Engine** — Functions + OpenAI (summaries, flashcards, quizzes)
5. **Tutor Chat** — streaming AI assistant
6. **Flashcards & Quizzes** — Cosmos DB + interactive UI
7. **Analytics & Dashboard** — progress, streaks, charts
8. **Notifications, monetization, admin** — later phases

---

## Learning Goal

This repo doubles as a hands-on Azure course. Each phase maps to AZ-900 concepts: resource groups, serverless, storage tiers, managed AI services, observability, and cost control.

See [docs/AZURE_ROADMAP.md](./docs/AZURE_ROADMAP.md) for the teaching plan.

---

## License

Private project — all rights reserved unless stated otherwise.
