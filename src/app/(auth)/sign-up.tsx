import { Link } from "expo-router";
import { useRef, useState } from "react";
import { StyleSheet, type TextInputInstance } from "react-native";

import { AuthForm, FormError } from "@/components/auth-form";
import { Button } from "@/components/button";
import { FormField } from "@/components/form-field";
import { ThemedText } from "@/components/themed-text";
import { useAuth } from "@/context/auth-context";
import { friendlyAuthError } from "@/lib/auth-errors";
import { validateSignUp } from "@/lib/validation";

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmRef = useRef<TextInputInstance>(null);

  async function onSubmit() {
    if (loading) return;
    const problem = validateSignUp({ name, email, password, confirmPassword });
    setError(problem);
    if (problem) return;

    setLoading(true);
    try {
      await signUp(name, email, password);
    } catch (e) {
      setError(friendlyAuthError(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthForm title="Create account" subtitle="It only takes a minute.">
      <FormField
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        autoCapitalize="words"
        autoComplete="name"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
      />
      <FormField
        ref={emailRef}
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
        placeholder="8+ characters, a letter and a number"
        autoComplete="new-password"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => confirmRef.current?.focus()}
      />
      <FormField
        ref={confirmRef}
        label="Confirm password"
        password
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        autoComplete="new-password"
        returnKeyType="done"
        onSubmitEditing={onSubmit}
      />
      <FormError message={error} />
      <Button title="Create account" onPress={onSubmit} loading={loading} />
      <Link href="/sign-in" dismissTo style={styles.switch}>
        <ThemedText type="small" themeColor="textSecondary">
          Already have an account?{" "}
          <ThemedText type="smallBold" themeColor="tint">
            Sign in
          </ThemedText>
        </ThemedText>
      </Link>
    </AuthForm>
  );
}

const styles = StyleSheet.create({
  switch: { alignSelf: "center", paddingVertical: 12 },
});
