import * as FileSystem from "expo-file-system/legacy";

type UploadUrlResponse = {
  uploadUrl: string;
  blobPath: string;
  expiresOn: string;
};

export function isUploadConfigured(): boolean {
  return Boolean(process.env.EXPO_PUBLIC_AZURE_UPLOAD_URL);
}

export function isExtractConfigured(): boolean {
  return Boolean(process.env.EXPO_PUBLIC_AZURE_EXTRACT_URL);
}

export async function extractTextFromBlob(
  userId: string,
  blobPath: string
): Promise<{ text: string; pageCount: number; charCount: number }> {
  const endpoint = process.env.EXPO_PUBLIC_AZURE_EXTRACT_URL;

  if (!endpoint) {
    throw new Error(
      "Extract URL is not configured. Add EXPO_PUBLIC_AZURE_EXTRACT_URL to mobile/.env."
    );
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, blobPath }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error ?? "Could not extract text from document.");
  }

  return data as { text: string; pageCount: number; charCount: number };
}

export async function requestUploadUrl(
  userId: string,
  fileName: string,
  contentType: string
): Promise<UploadUrlResponse> {
  const endpoint = process.env.EXPO_PUBLIC_AZURE_UPLOAD_URL;

  if (!endpoint) {
    throw new Error(
      "Upload URL is not configured. Add EXPO_PUBLIC_AZURE_UPLOAD_URL to mobile/.env."
    );
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, fileName, contentType }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error ?? "Could not get upload URL from Azure.");
  }

  return data as UploadUrlResponse;
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function uploadFileToBlob(
  localUri: string,
  uploadUrl: string,
  contentType: string
): Promise<{ status: number }> {
  const base64 = await FileSystem.readAsStringAsync(localUri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  const body = base64ToUint8Array(base64);

  const response = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "x-ms-blob-type": "BlockBlob",
      "Content-Type": contentType || "application/octet-stream",
    },
    body,
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(
      `Upload failed with status ${response.status}.${detail ? ` ${detail.slice(0, 120)}` : ""}`
    );
  }

  return { status: response.status };
}
