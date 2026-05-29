import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { Link, router } from "expo-router";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Screen } from "@/components/Screen";
import { Text } from "@/components/Text";
import { getAuthErrorMessage, useAuth } from "@/context/AuthContext";

export default function SignUpScreen() {
  const { signUp, configured } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignUp() {
    setError("");

    if (!configured) {
      setError("Firebase is not configured yet. Add your keys to mobile/.env.");
      return;
    }

    if (!email.trim() || !password || !confirmPassword) {
      setError("Fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await signUp(email, password);
      router.replace("/(app)/dashboard");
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
            <Text variant="subtitle">Create account</Text>
            <Text variant="caption">Start building your study flow.</Text>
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
            <Input
              label="Password"
              secureTextEntry
              autoComplete="new-password"
              value={password}
              onChangeText={setPassword}
              placeholder="At least 6 characters"
            />
            <Input
              label="Confirm password"
              secureTextEntry
              autoComplete="new-password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Repeat password"
            />
            {error ? <Text className="text-sm text-foreground-secondary">{error}</Text> : null}
            <Button title="Create account" loading={loading} onPress={handleSignUp} />
          </View>

          <View className="mt-6 flex-row justify-center gap-1">
            <Text variant="caption">Already have an account?</Text>
            <Link href="/(auth)/login" asChild>
              <Text className="text-sm font-semibold text-foreground">Sign in</Text>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
