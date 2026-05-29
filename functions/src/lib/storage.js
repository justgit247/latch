const {
  StorageSharedKeyCredential,
  generateBlobSASQueryParameters,
  BlobSASPermissions,
} = require("@azure/storage-blob");

function getStorageConfig() {
  return {
    accountName: process.env.AZURE_STORAGE_ACCOUNT_NAME?.toLowerCase().trim(),
    accountKey: process.env.AZURE_STORAGE_ACCOUNT_KEY?.trim(),
    containerName: process.env.AZURE_STORAGE_CONTAINER_NAME || "uploads",
  };
}

function parseBlobPath(blobPath) {
  const trimmed = blobPath.trim().replace(/^\/+/, "");
  const slashIndex = trimmed.indexOf("/");

  if (slashIndex === -1) {
    throw new Error("Invalid blob path.");
  }

  return {
    containerName: trimmed.slice(0, slashIndex),
    blobName: trimmed.slice(slashIndex + 1),
  };
}

function createBlobReadUrl(containerName, blobName, accountName, accountKey) {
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
      permissions: BlobSASPermissions.parse("r"),
      startsOn,
      expiresOn,
    },
    sharedKeyCredential
  ).toString();

  return `https://${accountName}.blob.core.windows.net/${containerName}/${blobName}?${sasToken}`;
}

function createReadUrlFromBlobPath(blobPath) {
  const { accountName, accountKey } = getStorageConfig();

  if (!accountName || !accountKey) {
    throw new Error("Storage account is not configured on the server.");
  }

  const { containerName, blobName } = parseBlobPath(blobPath);
  return createBlobReadUrl(containerName, blobName, accountName, accountKey);
}

module.exports = {
  getStorageConfig,
  createReadUrlFromBlobPath,
  parseBlobPath,
};
