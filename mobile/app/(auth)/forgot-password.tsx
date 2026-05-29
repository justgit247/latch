import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { Link, router } from "expo-router";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Screen } from "@/components/Screen";
import { Text } from "@/components/Text";
import { getAuthErrorMessage, useAuth } from "@/context/AuthContext";

export default function ForgotPasswordScreen() {
  const { resetPassword, configured } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    setError("");
    setMessage("");

    if (!configured) {
      setError("Firebase is not configured yet. Add your keys to mobile/.env.");
      return;
    }

    if (!email.trim()) {
      setError("Enter your email address.");
      return;
    }

    setLoading(true);

    try {
      await resetPassword(email);
      setMessage("Reset link sent. Check your inbox.");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerClassName="grow justify-center py-8"
          keyboardShouldPersistTaps="handled"
        >
          <View className="gap-2">
            <Text variant="subtitle">Reset password</Text>
            <Text variant="caption">
              We&apos;ll email you a link to choose a new password.
            </Text>
          </View>

          <View className="mt-10 gap-4">
            <Input
              label="Email"
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              placeholder="you@school.edu"
            />
            {error ? <Text className="text-sm text-foreground-secondary">{error}</Text> : null}
            {message ? <Text className="text-sm text-foreground">{message}</Text> : null}
            <Button title="Send reset link" loading={loading} onPress={handleReset} />
            <Button
              title="Back to sign in"
              variant="secondary"
              onPress={() => router.back()}
            />
          </View>

          <View className="mt-6 items-center">
            <Link href="/(auth)/login" asChild>
              <Text className="text-sm text-foreground-secondary">Return to login</Text>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
