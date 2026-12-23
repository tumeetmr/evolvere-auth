import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet } from "react-native";

import { AuthForm, FormError } from "@/components/auth-form";
import { Button } from "@/components/button";
import { FormField } from "@/components/form-field";
import { ThemedText } from "@/components/themed-text";
import { useAuth } from "@/context/auth-context";
import { friendlyAuthError } from "@/lib/auth-errors";
import { validateEmail } from "@/lib/validation";

export default function ForgotPasswordScreen() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    if (loading) return;
    const problem = validateEmail(email);
    setError(problem);
    if (problem) return;

    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (e) {
      setError(friendlyAuthError(e));
    } finally {
      setLoading(false);
    }
  }

  const backLink = (
    <Link href="/sign-in" dismissTo style={styles.back}>
      <ThemedText type="smallBold" themeColor="tint">
        Back to sign in
      </ThemedText>
    </Link>
  );

  if (sent) {
    // Firebase does not reveal whether the email has an account, so neither do we.
    return (
      <AuthForm
        title="Check your inbox"
        subtitle={`If an account exists for ${email.trim()}, a password reset link is on its way. Check your spam folder too.`}
      >
        {backLink}
      </AuthForm>
    );
  }

  return (
    <AuthForm
      title="Reset password"
      subtitle="Enter your email and we'll send you a reset link."
    >
      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        keyboardType="email-address"
        returnKeyType="send"
        onSubmitEditing={onSubmit}
      />
      <FormError message={error} />
      <Button title="Send reset link" onPress={onSubmit} loading={loading} />
      {backLink}
    </AuthForm>
  );
}

const styles = StyleSheet.create({
  back: { alignSelf: "center", paddingVertical: 12 },
});
