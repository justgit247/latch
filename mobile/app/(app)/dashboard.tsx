import { ScrollView, View, Pressable } from "react-native";
import { Link } from "expo-router";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Screen } from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAuth } from "@/context/AuthContext";
import { isUploadConfigured } from "@/lib/storage";

export default function DashboardScreen() {
  const { user, logOut } = useAuth();
  const firstName = user?.email?.split("@")[0] ?? "Student";
  const uploadReady = isUploadConfigured();

  return (
    <Screen className="bg-background-secondary">
      <ScrollView contentContainerClassName="gap-6 py-4">
        <View className="gap-1">
          <Text variant="caption">Welcome back</Text>
          <Text variant="title">{firstName}</Text>
          <Text variant="caption">Make it stick.</Text>
        </View>

        <Card>
          <View className="gap-1">
            <Text variant="label">Study streak</Text>
            <Text variant="subtitle">0 days</Text>
            <Text variant="caption">Upload notes to start your streak.</Text>
          </View>
        </Card>

        <View className="gap-3">
          <Text variant="label">Quick actions</Text>
          <Link href="/(app)/upload" asChild>
            <Pressable>
              <Card muted>
                <Text variant="body">Upload material</Text>
                <Text variant="caption" className="mt-1">
                  {uploadReady
                    ? "Send PDFs and images to Azure Blob Storage."
                    : "Set up Azure Blob Storage — see docs/PHASE2_BLOB_STORAGE.md"}
                </Text>
              </Card>
            </Pressable>
          </Link>
          <Card muted>
            <Text variant="body">AI tutor</Text>
            <Text variant="caption" className="mt-1">
              Coming in Phase 5 — Azure OpenAI
            </Text>
          </Card>
        </View>

        <Card>
          <Text variant="label">Recently studied</Text>
          <Text variant="caption" className="mt-2">
            No topics yet. Your dashboard will fill up as you study.
          </Text>
        </Card>

        <Button title="Sign out" variant="secondary" onPress={logOut} />
      </ScrollView>
    </Screen>
  );
}
