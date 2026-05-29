import { useState } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { router } from "expo-router";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Screen } from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAuth } from "@/context/AuthContext";
import {
  extractTextFromBlob,
  isExtractConfigured,
  isUploadConfigured,
  requestUploadUrl,
  uploadFileToBlob,
} from "@/lib/storage";

type PickedFile = {
  uri: string;
  name: string;
  mimeType: string;
  size?: number;
};

export default function UploadScreen() {
  const { user } = useAuth();
  const [file, setFile] = useState<PickedFile | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [uploading, setUploading] = useState(false);

  const configured = isUploadConfigured();
  const extractReady = isExtractConfigured();

  async function handlePickFile() {
    setError("");
    setStatus("");
    setExtractedText("");

    const result = await DocumentPicker.getDocumentAsync({
      type: ["application/pdf", "image/*"],
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (result.canceled || !result.assets?.length) {
      return;
    }

    const asset = result.assets[0];
    setFile({
      uri: asset.uri,
      name: asset.name,
      mimeType: asset.mimeType ?? "application/octet-stream",
      size: asset.size,
    });
  }

  async function handleUpload() {
    if (!user?.uid || !file) {
      return;
    }

    if (!configured) {
      setError(
        "Azure upload is not configured yet. Follow docs/PHASE2_BLOB_STORAGE.md."
      );
      return;
    }

    setUploading(true);
    setError("");
    setExtractedText("");
    setStatus("Requesting secure upload link...");

    try {
      const { uploadUrl, blobPath } = await requestUploadUrl(
        user.uid,
        file.name,
        file.mimeType
      );

      setStatus("Uploading to Azure Blob Storage...");
      await uploadFileToBlob(file.uri, uploadUrl, file.mimeType);

      setStatus(`Uploaded.\n${blobPath}`);

      if (!extractReady) {
        setStatus(
          `Uploaded successfully.\n${blobPath}\n\nAdd EXPO_PUBLIC_AZURE_EXTRACT_URL for OCR (Phase 3).`
        );
        return;
      }

      setStatus("Reading document with Azure Document Intelligence...");
      const { text, pageCount, charCount } = await extractTextFromBlob(
        user.uid,
        blobPath
      );

      setExtractedText(text);
      setStatus(
        `Done — ${pageCount} page(s), ${charCount.toLocaleString()} characters extracted.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
      setStatus("");
    } finally {
      setUploading(false);
    }
  }

  return (
    <Screen className="bg-background-secondary">
      <ScrollView contentContainerClassName="gap-6 py-4">
        <View className="gap-2">
          <Text variant="subtitle">Upload material</Text>
          <Text variant="caption">
            PDFs and images go to Blob Storage, then Document Intelligence
            extracts the text.
          </Text>
        </View>

        {!configured ? (
          <Card>
            <Text variant="label">Azure not connected yet</Text>
            <Text variant="caption" className="mt-2">
              See docs/PHASE2_BLOB_STORAGE.md.
            </Text>
          </Card>
        ) : null}

        <Card>
          <Text variant="label">Selected file</Text>
          {file ? (
            <View className="mt-2 gap-1">
              <Text variant="body">{file.name}</Text>
              <Text variant="caption">{file.mimeType}</Text>
              {file.size ? (
                <Text variant="caption">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </Text>
              ) : null}
            </View>
          ) : (
            <Text variant="caption" className="mt-2">
              No file selected yet.
            </Text>
          )}
        </Card>

        {extractedText ? (
          <Card muted>
            <Text variant="label">Extracted text preview</Text>
            <Text variant="caption" className="mt-2">
              {extractedText.slice(0, 1200)}
              {extractedText.length > 1200 ? "..." : ""}
            </Text>
          </Card>
        ) : null}

        {error ? (
          <Text className="text-sm text-foreground-secondary">{error}</Text>
        ) : null}
        {status ? (
          <Text className="text-sm text-foreground">{status}</Text>
        ) : null}

        {uploading ? (
          <ActivityIndicator color="#0A0A0A" />
        ) : null}

        <View className="gap-3">
          <Button title="Choose file" variant="secondary" onPress={handlePickFile} />
          <Button
            title="Upload & extract text"
            onPress={handleUpload}
            disabled={!file || uploading}
            loading={uploading}
          />
          <Button title="Back to dashboard" variant="ghost" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </Screen>
  );
}
