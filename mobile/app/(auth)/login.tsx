import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { Link, router } from "expo-router";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Screen } from "@/components/Screen";
import { Text } from "@/components/Text";
import { getAuthErrorMessage, useAuth } from "@/context/AuthContext";

export default function LoginScreen() {
  const { signIn, configured } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError("");

    if (!configured) {
      setError("Firebase is not configured yet. Add your keys to mobile/.env.");
      return;
    }

    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      await signIn(email, password);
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
          <View className="gap-3">
            <Text variant="title">Latch</Text>
            <Text variant="caption">Make it stick.</Text>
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
              autoComplete="password"
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
            />
            {error ? <Text className="text-sm text-foreground-secondary">{error}</Text> : null}
            <Button title="Sign in" loading={loading} onPress={handleLogin} />
          </View>

          <View className="mt-6 items-center gap-3">
            <Link href="/(auth)/forgot-password" asChild>
              <Text className="text-sm text-foreground-secondary">Forgot password?</Text>
            </Link>
            <View className="flex-row gap-1">
              <Text variant="caption">No account?</Text>
              <Link href="/(auth)/signup" asChild>
                <Text className="text-sm font-semibold text-foreground">Sign up</Text>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
