import { Link } from "expo-router";
import { useRef, useState } from "react";
import { StyleSheet, type TextInputInstance } from "react-native";

import { AuthForm, FormError } from "@/components/auth-form";
import { Button } from "@/components/button";
import { FormField } from "@/components/form-field";
import { ThemedText } from "@/components/themed-text";
import { useAuth } from "@/context/auth-context";
import { friendlyAuthError } from "@/lib/auth-errors";
import { validateSignIn } from "@/lib/validation";

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const passwordRef = useRef<TextInputInstance>(null);

  async function onSubmit() {
    if (loading) return;
    const problem = validateSignIn(email, password);
    setError(problem);
    if (problem) return;

    setLoading(true);
    try {
      // No navigation here: the guard in the root layout switches screens.
      await signIn(email, password);
    } catch (e) {
      setError(friendlyAuthError(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthForm title="Welcome back" subtitle="Sign in to continue.">
      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        keyboardType="email-address"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <FormField
        ref={passwordRef}
        label="Password"
        password
        value={password}
        onChangeText={setPassword}
        autoComplete="current-password"
        returnKeyType="done"
        onSubmitEditing={onSubmit}
      />
      <Link href="/forgot-password" style={styles.forgot}>
        <ThemedText type="smallBold" themeColor="tint">
          Forgot password?
        </ThemedText>
      </Link>
      <FormError message={error} />
      <Button title="Sign in" onPress={onSubmit} loading={loading} />
      <Link href="/sign-up" style={styles.switch}>
        <ThemedText type="small" themeColor="textSecondary">
          New here?{" "}
          <ThemedText type="smallBold" themeColor="tint">
            Create an account
          </ThemedText>
        </ThemedText>
      </Link>
    </AuthForm>
  );
}

const styles = StyleSheet.create({
  forgot: { alignSelf: "flex-end", paddingVertical: 8 },
  switch: { alignSelf: "center", paddingVertical: 12 },
});
