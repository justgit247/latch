const { app } = require("@azure/functions");
const {
  StorageSharedKeyCredential,
  generateBlobSASQueryParameters,
  BlobSASPermissions,
} = require("@azure/storage-blob");
const crypto = require("crypto");

function sanitizeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);
}

app.http("getUploadUrl", {
  methods: ["POST", "OPTIONS"],
  authLevel: "anonymous",
  handler: async (request, context) => {
    if (request.method === "OPTIONS") {
      return {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      };
    }

    try {
      const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME?.toLowerCase().trim();
      const accountKey = process.env.AZURE_STORAGE_ACCOUNT_KEY?.trim();
      const containerName =
        process.env.AZURE_STORAGE_CONTAINER_NAME || "uploads";

      if (!accountName || !accountKey) {
        return {
          status: 500,
          jsonBody: { error: "Storage account is not configured on the server." },
          headers: { "Access-Control-Allow-Origin": "*" },
        };
      }

      const body = await request.json();
      const userId = body?.userId?.trim();
      const fileName = sanitizeFileName(body?.fileName || "upload");
      const contentType = body?.contentType || "application/octet-stream";

      if (!userId) {
        return {
          status: 400,
          jsonBody: { error: "userId is required." },
          headers: { "Access-Control-Allow-Origin": "*" },
        };
      }

      const blobName = `${userId}/${crypto.randomUUID()}-${fileName}`;
      const sharedKeyCredential = new StorageSharedKeyCredential(
        accountName,
        accountKey
      );

      const startsOn = new Date(Date.now() - 5 * 60 * 1000);
      const expiresOn = new Date(Date.now() + 15 * 60 * 1000);

      const sasToken = generateBlobSASQueryParameters(
        {
          containerName,
          blobName,
          permissions: BlobSASPermissions.parse("racw"),
          startsOn,
          expiresOn,
        },
        sharedKeyCredential
      ).toString();

      const uploadUrl = `https://${accountName}.blob.core.windows.net/${containerName}/${blobName}?${sasToken}`;

      return {
        status: 200,
        jsonBody: {
          uploadUrl,
          blobPath: `${containerName}/${blobName}`,
          expiresOn: expiresOn.toISOString(),
        },
        headers: { "Access-Control-Allow-Origin": "*" },
      };
    } catch (error) {
      context.error("getUploadUrl failed:", error);
      return {
        status: 500,
        jsonBody: { error: "Failed to create upload URL." },
        headers: { "Access-Control-Allow-Origin": "*" },
      };
    }
  },
});
