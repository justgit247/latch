# Latch — Project Specification

AI Study Companion — Azure Cloud Native Version

**Latch** is a modern AI-powered study companion mobile app for students preparing for exams, studying difficult chapters, or reviewing notes.

The app should feel modern, intelligent, clean, motivating, and premium with smooth animations and excellent UX.

This project follows a cloud-native architecture using Microsoft Azure to learn real-world cloud engineering, scalable backend systems, AI integrations, and serverless computing — while preparing for **AZ-900**.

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

---

## Core Features

### 1. Authentication

- Sign up, login, forgot password, Google Sign-In
- Phase 1: Firebase Authentication
- Phase 2: Azure AD B2C migration

### 2. Dashboard

- Welcome message, daily study streak, recently studied topics
- Study progress, quick upload shortcuts, AI recommendations
- Modern card-based layout, smooth transitions, mobile-first UX

### 3. Upload Study Material

- PDFs, images, screenshots, typed notes, camera scans
- Voice recordings (future)
- Azure Blob Storage — secure uploads, user-specific folders, progress indicators

### 4. OCR + Text Extraction

- Azure AI Document Intelligence
- Extract text from PDFs, screenshots, scanned notes, handwritten content
- Output feeds directly into AI processing

### 5. AI Processing Engine

- Azure OpenAI Service
- Generate: explanations, summaries, bullet notes, key concepts, flashcards, exam questions, quizzes, revision guides

### 6. AI Tutor Chat

- Ask questions about uploaded material, request simpler explanations, examples, motivation
- Azure OpenAI with streaming responses where possible

### 7. Flashcards System

- Auto-generated interactive flashcards, flip animation, mark difficult, favorites, review mode
- Stored in Cosmos DB

### 8. Quiz Generator

- Multiple choice, true/false, short-answer
- Score tracking, retry incorrect, timed quizzes, AI explanations for wrong answers

### 9. Study Analytics

- Sessions, duration, strongest/weakest subjects, quiz scores, streaks
- Cosmos DB + progress charts and insights

### 10. Notifications

- Study reminders, streak reminders, exam countdowns
- Firebase Cloud Messaging initially

### 11. Backend APIs

- Azure Functions — AI, quiz/flashcard generation, OCR, analytics, secure API handling
- Serverless, scalable, event-driven

### 12. Monitoring & Logging

- Azure Application Insights — API performance, AI token usage, errors, user activity

### 13. UI/UX Design Direction

**Style:** modern, minimal, premium, student-friendly

**Inspiration:** Notion, Linear, ChatGPT (layout clarity — not color)

**Elements:** rounded cards, smooth animations, clean typography, generous whitespace

**Color palette — monochrome only:**

| Role | Value |
|---|---|
| Background | `#FFFFFF` / `#FAFAFA` |
| Surface / cards | `#F5F5F5` or white + `#E5E5E5` border |
| Primary text | `#0A0A0A` / `#171717` |
| Secondary text | `#737373` / `#A3A3A3` |
| Borders | `#E5E5E5` |
| Primary button | Black fill, white text |
| Secondary button | White fill, black border |

No purple, no gradients, no color accents. Dark mode (optional later) inverts the same system.

### 14. Monetization

**Free:** limited uploads, AI chats, quizzes

**Premium:** unlimited uploads, AI tutor, advanced analytics, PDF exports, voice explanations, custom study plans

### 15. Future Features

Voice AI tutor, study groups, AI study plans, handwriting recognition, offline mode, exam prediction, gamification, leaderboards

### 16. Admin Dashboard

Monitor users, AI token usage, storage, subscriptions, flagged content, analytics

### 17. Cloud Engineering Learning Goals

- Azure cloud architecture
- Serverless computing
- Cloud storage
- AI integrations
- Observability
- Authentication systems
- API security
- Scalable backend systems
- Monitoring and logging
- Cost optimization

### 18. Deployment

- Frontend: Expo EAS Build (Android first)
- Backend: Azure Functions
- Storage: Azure Blob Storage
- Database: Cosmos DB
- Monitoring: Azure Application Insights

---

## Important Notes

Focus on: exceptional UX, simplicity, speed, responsiveness, scalability, clean architecture.

Latch should feel calming, intelligent, modern, and motivating — while showcasing real-world Azure cloud engineering skills.
