# Latch — Project Specification

> **Canonical reference.** All product, design, architecture, and feature decisions for Latch live here. When in doubt, follow this document.

**Make it stick.**

---

## Overview

**Latch** is a modern AI-powered study companion mobile app for students preparing for exams, studying difficult chapters, or reviewing notes.

The app should feel modern, intelligent, clean, motivating, and premium — with smooth animations and excellent UX.

This project follows a **cloud-native architecture** using **Microsoft Azure** to learn real-world cloud engineering, scalable backend systems, AI integrations, and serverless computing — while preparing for **AZ-900**.

---

## Primary Goal

Allow students to upload study material and receive:

- simplified explanations
- AI tutoring
- summaries
- flashcards
- quizzes
- study analytics
- personalized learning assistance

---

## Tech Stack

**Frontend:**

- React Native
- Expo
- NativeWind / Tailwind CSS
- TypeScript

**Backend & Cloud:**

- Microsoft Azure
- Azure Functions
- Azure Blob Storage
- Azure OpenAI Service
- Cosmos DB
- Azure AI Document Intelligence
- Azure Application Insights

**Authentication:**

- Firebase Authentication initially
- Azure AD B2C later

**Notifications:**

- Firebase Cloud Messaging initially

**Deployment:**

- Expo EAS Build (Android first)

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

See [AZURE_ROADMAP.md](./AZURE_ROADMAP.md) for the Azure learning plan mapped to each phase.

---

## Core Features

### 1. Authentication

Implement:

- Sign up
- Login
- Forgot password
- Google Sign-In

**Phase 1:** Firebase Authentication

**Phase 2:** Azure AD B2C migration

---

### 2. Dashboard

Dashboard should display:

- Welcome message
- Daily study streak
- Recently studied topics
- Study progress
- Quick upload shortcuts
- AI recommendations

**Design:**

- Card-based layout with generous whitespace
- Smooth transitions
- Mobile-first UX
- Monochrome palette only (see Design System below)

---

### 3. Upload Study Material

Allow users to upload:

- PDFs
- Images
- Screenshots
- Typed notes
- Camera scans
- Voice recordings (future)

**Use:** Azure Blob Storage

**Requirements:**

- Secure uploads
- Organized file containers
- User-specific folders
- Progress indicators

---

### 4. OCR + Text Extraction

**Use:** Azure AI Document Intelligence

Extract:

- text from PDFs
- screenshots
- scanned notes
- handwritten content

The extracted text should automatically prepare for AI processing.

---

### 5. AI Processing Engine

**Use:** Azure OpenAI Service

The AI system should generate:

- simple explanations
- chapter summaries
- bullet-point notes
- key concepts
- flashcards
- exam questions
- quizzes
- revision guides

**Prompt examples:**

- “Explain this simply.”
- “Summarize this chapter.”
- “Generate 10 quiz questions.”
- “Turn this into flashcards.”

---

### 6. AI Tutor Chat

Create an AI tutor assistant where users can:

- ask questions about uploaded material
- request simpler explanations
- ask for examples
- get study help
- receive motivation

**Example prompts:**

- “Explain this like I’m 12.”
- “Give me a real-world example.”
- “Quiz me on this topic.”

**Use:**

- Azure OpenAI Service
- Streaming responses where possible

---

### 7. Flashcards System

Generate interactive flashcards automatically.

**Features:**

- Flip animation
- Mark difficult cards
- Save favorites
- Review mode
- AI-generated memory hints

**Store flashcards in:** Cosmos DB

---

### 8. Quiz Generator

Generate:

- multiple choice quizzes
- true/false questions
- short-answer questions

**Features:**

- score tracking
- retry incorrect answers
- timed quizzes
- AI explanations for wrong answers

---

### 9. Study Analytics

Track:

- study sessions
- study duration
- strongest subjects
- weakest subjects
- quiz scores
- streaks

**Store analytics in:** Cosmos DB

**Visualize:**

- progress charts
- performance insights
- study consistency

Charts and graphs use grayscale only — no colored data series.

---

### 10. Notifications

Implement:

- study reminders
- streak reminders
- exam countdowns

**Use:** Firebase Cloud Messaging initially

---

### 11. Backend APIs

**Use:** Azure Functions

Functions should handle:

- AI requests
- quiz generation
- flashcard generation
- OCR processing
- analytics calculations
- secure API handling

**Architecture style:**

- serverless
- scalable
- event-driven

---

### 12. Monitoring & Logging

**Use:** Azure Application Insights

Track:

- API performance
- AI token usage
- crashes
- errors
- user activity
- backend logs

---

### 13. Monetization

**Free Plan:**

- limited uploads
- limited AI chats
- limited quizzes

**Premium Plan:**

- unlimited uploads
- unlimited AI tutor access
- advanced analytics
- PDF exports
- voice explanations
- custom study plans

---

### 14. Future Features

Planned future features:

- voice AI tutor
- collaborative study groups
- AI-generated study plans
- handwriting recognition
- offline mode
- exam prediction system
- gamification
- leaderboard system

---

### 15. Admin Dashboard

Create a simple admin panel to:

- monitor users
- monitor AI token usage
- monitor storage usage
- manage subscriptions
- manage flagged content
- monitor analytics

Admin UI follows the same monochrome design system as the mobile app.

---

## Design System

This is the permanent visual direction for Latch. **Do not deviate** unless this document is updated first.

### Brand

| Item | Value |
|---|---|
| **Name** | Latch |
| **Tagline** | Make it stick. |
| **Personality** | Calm, focused, intelligent, premium |
| **Audience** | Students who want clarity, not clutter |

### Style Principles

- **Monochrome only** — no accent colors, no purple, no navy, no gradients, no glassmorphism
- Hierarchy through **typography, spacing, and weight** — not color
- **Generous whitespace** — let content breathe
- **Rounded cards** with subtle `#E5E5E5` borders, not heavy shadows
- **Smooth animations** — purposeful, never flashy (page transitions, card flips, subtle fades)
- **Clean typography** — readable at a glance, strong heading/body contrast
- **Mobile-first** — thumb-friendly targets, clear navigation

### Inspiration

Take layout clarity and calm from:

- **Notion** — structured content, quiet UI
- **Linear** — precision, spacing, premium feel
- **ChatGPT** — conversational layout clarity (not color)

**Do not borrow from:** Duolingo-style bright gamification, purple/gradient SaaS themes, or dark-mode-first color apps.

### Color Palette

| Role | Hex | Usage |
|---|---|---|
| Background (primary) | `#FFFFFF` | Main screens |
| Background (secondary) | `#FAFAFA` | Subtle page variation, sections |
| Surface / cards | `#FFFFFF` or `#F5F5F5` | Cards on `#FAFAFA` backgrounds |
| Primary text | `#0A0A0A` | Headings, body, labels |
| Text (emphasis) | `#171717` | Strong headings when needed |
| Secondary text | `#737373` | Captions, metadata, hints |
| Tertiary text | `#A3A3A3` | Placeholders, disabled labels |
| Borders | `#E5E5E5` | Card edges, dividers, inputs |
| Primary button | `#0A0A0A` fill, `#FFFFFF` text | Main CTAs |
| Secondary button | `#FFFFFF` fill, `#0A0A0A` text, `#E5E5E5` border | Secondary actions |
| Disabled | `#E5E5E5` fill, `#A3A3A3` text | Inactive controls |

**Rules:**

- No colored success/error states — use weight, icons, and copy instead (or neutral gray variants)
- Charts and graphs: grayscale lines and fills only
- Images and user uploads may contain color; the **UI chrome** does not

### Dark Mode (optional, later)

If added, invert the same system — do not introduce accent colors in dark mode either:

- Background: `#0A0A0A` / `#171717`
- Text: `#FAFAFA` primary, `#A3A3A3` secondary
- Borders: `#262626`
- Primary button: white fill, black text

### Typography

- Prefer system fonts or a single clean sans-serif (e.g. Inter-style)
- Clear scale: large titles → section headers → body → captions
- Use **weight** (regular / medium / semibold / bold) for hierarchy, not color

### Components

- **Cards:** white or `#F5F5F5` surface, 1px `#E5E5E5` border, moderate border radius
- **Buttons:** black primary, outlined secondary — no gradient fills
- **Inputs:** white background, `#E5E5E5` border, `#0A0A0A` text
- **Navigation:** minimal tab bar or header — black active state, gray inactive
- **Flashcards:** flip animation on neutral cards — no colored front/back

---

## Cloud Engineering Learning Goals

This project should help learn:

- Azure cloud architecture
- serverless computing
- cloud storage
- AI integrations
- observability
- authentication systems
- API security
- scalable backend systems
- monitoring and logging
- cost optimization

Each build phase maps to AZ-900 concepts. See [AZURE_ROADMAP.md](./AZURE_ROADMAP.md).

---

## Deployment

| Layer | Target |
|---|---|
| Frontend | Expo EAS Build — Android first |
| Backend | Azure Functions |
| Storage | Azure Blob Storage |
| Database | Cosmos DB |
| Monitoring | Azure Application Insights |

---

## Important Notes

Focus heavily on:

- exceptional UX
- simplicity
- speed
- responsiveness
- scalability
- clean architecture

**Latch** should feel calming, intelligent, modern, and motivating for students — while showcasing real-world cloud engineering skills using Microsoft Azure.

When building any screen, feature, or component: **check this document first.**
