import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FormError } from "@/components/auth-form";
import { Button } from "@/components/button";
import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { useTheme } from "@/hooks/use-theme";
import { friendlyAuthError } from "@/lib/auth-errors";
import { db } from "@/lib/firebase";

export default function HomeScreen() {
  const { user, signOut } = useAuth();
  const theme = useTheme();
  const uid = user?.uid;
  const [profileName, setProfileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!uid) return;
    // Live, because right after sign-up this screen opens before the profile is saved.
    return onSnapshot(
      doc(db, "users", uid),
      (snapshot) => {
        setProfileName(snapshot.data()?.displayName ?? null);
        setError(null);
      },
      (e) => {
        console.warn("Could not load profile:", e.code);
        setError("We couldn't load your profile.");
      },
    );
  }, [uid]);

  async function onSignOut() {
    setSigningOut(true);
    try {
      await signOut();
    } catch (e) {
      setError(friendlyAuthError(e));
      setSigningOut(false);
    }
  }

  const name = profileName ?? user?.displayName;

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <ThemedText type="subtitle" accessibilityRole="header">
          {name ? `Hi, ${name}` : "Welcome"}
        </ThemedText>
        <ThemedText themeColor="textSecondary">
          Signed in as {user?.email}
        </ThemedText>
        <FormError message={error} />
      </View>
      <Button
        title="Sign out"
        variant="secondary"
        onPress={onSignOut}
        loading={signingOut}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: Spacing.four },
  content: { flex: 1, justifyContent: "center", gap: Spacing.two },
});
