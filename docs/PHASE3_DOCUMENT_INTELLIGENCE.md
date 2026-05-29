# Phase 3 — Azure Document Intelligence (OCR)

Step-by-step guide. Complete each step before moving to the next.

---

## Lecture: What is Document Intelligence?

Your PDF is in Blob Storage as **bytes**. AI can't read it until we extract **text**.

**Document Intelligence** (formerly Form Recognizer) is Azure's **managed OCR service**:

| Term | Plain English |
|---|---|
| **OCR** | Optical Character Recognition — computer reads text from images/PDFs |
| **Managed AI (PaaS)** | Microsoft runs the model; you send a document, get text back |
| **prebuilt-read** | A ready-made model for general documents (no training needed) |

**Flow for Latch:**

```
Upload (Phase 2) → Blob Storage → Document Intelligence → text → OpenAI (Phase 4)
```

**AZ-900 topics:** Azure AI as PaaS, API keys, data residency (East US), responsible AI.

---

## Step 1 — Create Document Intelligence in Azure Portal

1. Go to [portal.azure.com](https://portal.azure.com)
2. Search **Document intelligence** → **+ Create**
3. Fill in:

| Field | Value |
|---|---|
| **Resource group** | `latchprep` |
| **Region** | **East US** (same as everything else) |
| **Name** | `di-latch-devjm` (or add your initials — globally unique) |
| **Pricing tier** | **Free F0** if available, otherwise **Standard S0** for dev |

4. **Review + create** → wait for deployment
5. Open the resource → **Keys and Endpoint** (left menu under Resource Management)
6. Save these somewhere safe (Notepad — not GitHub):

| What to copy | Example shape |
|---|---|
| **Endpoint** | `https://di-latch-devjm.cognitiveservices.azure.com/` |
| **KEY 1** | long secret string |

**Do not** put these in `mobile/.env` — they stay on the server (Function App).

---

## Step 2 — Add keys to Function App

1. Open **func-latch-devjm**
2. Search left menu for **environment** → **Environment variables**
3. **App settings** tab → **+ Add**:

| Name | Value |
|---|---|
| `DOCUMENT_INTELLIGENCE_ENDPOINT` | your endpoint URL (include trailing `/`) |
| `DOCUMENT_INTELLIGENCE_KEY` | KEY 1 |

4. **Apply** → **Confirm** → wait 30 seconds

You should already have these from Phase 2:

- `AZURE_STORAGE_ACCOUNT_NAME` = `stlatchdevjm` (all lowercase)
- `AZURE_STORAGE_ACCOUNT_KEY`
- `AZURE_STORAGE_CONTAINER_NAME` = `uploads`

---

## Step 3 — Deploy the new `extractText` function

In PowerShell:

```powershell
cd c:\Users\mainw\latch\functions
.\deploy.ps1
```

After deploy, note the invoke URL (Flex Consumption uses a long hostname):

```
https://func-latch-devjm-XXXX.eastus-01.azurewebsites.net/api/extracttext
```

---

## Step 4 — Configure the mobile app

Add to `mobile/.env`:

```env
EXPO_PUBLIC_AZURE_EXTRACT_URL=https://YOUR-FUNCTION-HOST/api/extracttext
```

Use the **same hostname** as your upload URL, but path is `/api/extracttext`.

Restart Expo:

```powershell
cd c:\Users\mainw\latch\mobile
npx expo start --offline
```

---

## Step 5 — Test the full pipeline

1. Latch → **Upload material**
2. Pick a PDF with readable text
3. Tap **Upload & extract text**
4. Wait — OCR can take 10–30 seconds for a PDF
5. You should see **extracted text preview** on screen

The file is still private in Blob — only the Function reads it via a temporary link.

---

## Troubleshooting

| Error | Fix |
|---|---|
| "Document Intelligence is not configured" | Step 2 env vars missing — Apply + Confirm |
| 403 on storage | Storage account name must be lowercase `stlatchdevjm` |
| Empty text | Try a clearer PDF; scanned handwriting is harder |
| Timeout | Large PDFs take longer — try a 1-page doc first |

---

## What's next (Phase 4)

Extracted text → **Azure OpenAI** → summaries, flashcards, quizzes.
