import { Stack } from "expo-router";

export const unstable_settings = {
  anchor: "sign-in",
};

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Listed first so signed-out users land here. */}
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}
