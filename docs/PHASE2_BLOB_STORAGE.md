# Phase 2 — Azure Blob Storage (Uploads)

Step-by-step guide. Do this in [portal.azure.com](https://portal.azure.com) before testing uploads in the app.

---

## Lecture: What is Blob Storage?

**Blob** = Binary Large Object = files in the cloud (PDFs, images, etc.).

| Term | Plain English |
|---|---|
| **Storage Account** | The "account" that holds your files — like a cloud hard drive |
| **Container** | A top-level folder inside the account (e.g. `uploads`) |
| **Blob** | An individual file |
| **SAS token** | A temporary, limited-access URL — the app uploads without your secret keys |

**Why not put storage keys in the phone app?** Anyone could extract them and access your entire storage account. Instead, a small **Azure Function** mints a short-lived SAS URL for one file upload.

**AZ-900 topics:** Blob vs File vs Queue storage, LRS redundancy, Hot tier, encryption at rest, SAS security.

---

## Step 1 — Create a Storage Account

1. Portal → **Storage accounts** → **+ Create**
2. Fill in:

| Field | Value |
|---|---|
| **Resource group** | `latchprep` |
| **Storage account name** | `stlatchdev` + your initials (must be globally unique, lowercase only, 3–24 chars) e.g. `stlatchdevjm` |
| **Region** | **East US** (same as your resource group) |
| **Performance** | Standard |
| **Redundancy** | **Locally-redundant storage (LRS)** — cheapest for dev |

3. **Advanced** tab — leave defaults (Hot access tier is fine)
4. **Tags** (optional): `project=Latch`, `environment=dev`
5. **Review + create**

Save your storage account name — you'll need it later.

---

## Step 2 — Create the `uploads` container

1. Open your new Storage Account
2. Left menu → **Containers** → **+ Container**
3. Name: `uploads`
4. **Public access level:** **Private** (no anonymous access)
5. Create

Your file paths will look like:

```
uploads/{firebase-user-id}/my-notes.pdf
```

---

## Step 3 — Copy your access key

1. Storage Account → **Security + networking** → **Access keys**
2. Click **Show** on **key1**
3. Copy the **Connection string** (or account name + key separately)

Keep this secret — never commit it to GitHub or put it in the mobile app.

---

## Step 4 — Create a Function App (upload URL generator)

This tiny serverless function returns a temporary upload URL. It's your first taste of **Azure Functions** (serverless compute).

1. Portal → **Function App** → **+ Create**

| Field | Value |
|---|---|
| **Resource group** | `latchprep` |
| **Function App name** | `func-latch-dev` + initials e.g. `func-latch-devjm` |
| **Publish** | Code |
| **Runtime stack** | Node.js |
| **Version** | 20 LTS |
| **Region** | East US |
| **Operating system** | Linux |
| **Plan type** | **Consumption (Serverless)** — pay per execution |

2. **Storage**: use your storage account from Step 1 (Functions needs one for its own runtime)
3. **Review + create**

---

## Step 5 — Deploy the function from this repo

On your machine:

```powershell
cd c:\Users\mainw\latch\functions
npm install
```

Set app settings in Azure Portal → Function App → **Settings** → **Environment variables**:

| Name | Value |
|---|---|
| `AZURE_STORAGE_ACCOUNT_NAME` | your storage account name |
| `AZURE_STORAGE_ACCOUNT_KEY` | key1 from Step 3 |
| `AZURE_STORAGE_CONTAINER_NAME` | `uploads` |

Deploy (requires [Azure Functions Core Tools](https://learn.microsoft.com/en-us/azure/azure-functions/functions-run-local)):

```powershell
func azure functionapp publish YOUR_FUNCTION_APP_NAME
```

Or deploy from VS Code with the Azure Functions extension.

Your function URL will be:

```
https://YOUR_FUNCTION_APP_NAME.azurewebsites.net/api/getUploadUrl
```

---

## Step 6 — Configure the mobile app

Add to `mobile/.env`:

```env
EXPO_PUBLIC_AZURE_UPLOAD_URL=https://YOUR_FUNCTION_APP_NAME.azurewebsites.net/api/getUploadUrl
```

Restart Expo (`npm start`).

---

## Step 7 — Test the flow

1. Open Latch → Dashboard → **Upload material**
2. Pick a PDF or image
3. Tap **Upload**
4. Verify in Portal → Storage Account → **Containers** → `uploads` → your user folder → your file

---

## Cost note (dev)

Blob Storage LRS Hot tier is very cheap for learning — often under $1/month for small files. Consumption Functions have a generous free grant (1M executions/month).

Set a budget alert on your subscription if you haven't already ($20–50/month).

---

## What's next (Phase 3)

Uploaded files → **Azure Document Intelligence** → extract text → feed to AI.
