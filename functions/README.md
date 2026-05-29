# Latch Azure Functions

Phase 2: `getUploadUrl` — returns a short-lived SAS URL so the mobile app can upload files to Blob Storage without exposing storage keys.

## Local setup

```powershell
cd functions
npm install
copy local.settings.json.example local.settings.json
```

Fill in `local.settings.json` with your Storage Account name and key.

Requires [Azure Functions Core Tools v4](https://learn.microsoft.com/en-us/azure/azure-functions/functions-run-local).

```powershell
func start
```

Test:

```powershell
curl -X POST http://localhost:7071/api/getUploadUrl `
  -H "Content-Type: application/json" `
  -d "{\"userId\":\"test-user\",\"fileName\":\"notes.pdf\",\"contentType\":\"application/pdf\"}"
```

## Deploy to Azure

Log in first (once per machine):

```powershell
az login
```

If `az` is not recognized, refresh PATH (Windows):

```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
```

Deploy:

```powershell
npx func azure functionapp publish func-latch-devjm --javascript
```

Or: `npm run deploy`

Set environment variables in Azure Portal → Function App → Environment variables (same keys as `local.settings.json`).

See [docs/PHASE2_BLOB_STORAGE.md](../docs/PHASE2_BLOB_STORAGE.md) for the full Portal walkthrough.
