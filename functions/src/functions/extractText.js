const { app } = require("@azure/functions");
const {
  DocumentAnalysisClient,
  AzureKeyCredential,
} = require("@azure/ai-form-recognizer");
const { createReadUrlFromBlobPath } = require("../lib/storage");

function corsHeaders() {
  return { "Access-Control-Allow-Origin": "*" };
}

app.http("extractText", {
  methods: ["POST", "OPTIONS"],
  authLevel: "anonymous",
  handler: async (request, context) => {
    if (request.method === "OPTIONS") {
      return {
        status: 204,
        headers: {
          ...corsHeaders(),
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      };
    }

    try {
      const endpoint = process.env.DOCUMENT_INTELLIGENCE_ENDPOINT?.trim();
      const apiKey = process.env.DOCUMENT_INTELLIGENCE_KEY?.trim();

      if (!endpoint || !apiKey) {
        return {
          status: 500,
          jsonBody: {
            error:
              "Document Intelligence is not configured. Add DOCUMENT_INTELLIGENCE_ENDPOINT and DOCUMENT_INTELLIGENCE_KEY to the Function App.",
          },
          headers: corsHeaders(),
        };
      }

      const body = await request.json();
      const userId = body?.userId?.trim();
      const blobPath = body?.blobPath?.trim();

      if (!userId || !blobPath) {
        return {
          status: 400,
          jsonBody: { error: "userId and blobPath are required." },
          headers: corsHeaders(),
        };
      }

      const expectedPrefix = `uploads/${userId}/`;
      if (!blobPath.startsWith(expectedPrefix)) {
        return {
          status: 403,
          jsonBody: { error: "You can only extract text from your own uploads." },
          headers: corsHeaders(),
        };
      }

      const documentUrl = createReadUrlFromBlobPath(blobPath);
      const client = new DocumentAnalysisClient(
        endpoint,
        new AzureKeyCredential(apiKey)
      );

      context.log(`Starting OCR for ${blobPath}`);
      const poller = await client.beginAnalyzeDocumentFromUrl(
        "prebuilt-read",
        documentUrl
      );
      const result = await poller.pollUntilDone();
      const text = result.content?.trim() || "";

      return {
        status: 200,
        jsonBody: {
          text,
          pageCount: result.pages?.length ?? 0,
          blobPath,
          charCount: text.length,
        },
        headers: corsHeaders(),
      };
    } catch (error) {
      context.error("extractText failed:", error);
      return {
        status: 500,
        jsonBody: {
          error:
            error instanceof Error
              ? error.message
              : "Failed to extract text from document.",
        },
        headers: corsHeaders(),
      };
    }
  },
});
