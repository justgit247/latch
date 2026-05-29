# Latch Mobile

Expo app for Latch — Phase 1 (Foundation).

## Run locally

**Important:** run commands from the `mobile/` folder, not the repo root.

```powershell
cd mobile
npm install
npm start
```

Scan the QR code with **Expo Go** on your phone. This project uses **Expo SDK 54** to match the App Store version of Expo Go.

## Firebase setup (required for login)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project (e.g. `latch-dev`)
3. Add a **Web app** — copy the config values
4. Enable **Authentication → Email/Password**
5. Copy `.env.example` to `.env` and paste your keys:

```powershell
copy .env.example .env
```

6. Restart Expo (`npm start`) after saving `.env`

## Phase 1 screens

- Login / Sign up / Forgot password
- Dashboard (placeholder cards for Phase 2+)

## Design

Monochrome only — see [PROJECT_SPEC.md](../docs/PROJECT_SPEC.md).
