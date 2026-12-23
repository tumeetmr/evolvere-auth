import { useState, type Ref } from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type FormFieldProps = Omit<TextInputProps, "style" | "secureTextEntry"> & {
  label: string;
  /** Hides the text and adds a Show/Hide toggle. */
  password?: boolean;
  ref?: Ref<TextInputInstance>;
};

export function FormField({ label, password = false, ref, ...rest }: FormFieldProps) {
  const theme = useTheme();
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.field}>
      <ThemedText type="smallBold">{label}</ThemedText>
      <View
        style={[
          styles.inputRow,
          {
            backgroundColor: theme.backgroundElement,
            borderColor: theme.backgroundSelected,
          },
        ]}
      >
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          placeholderTextColor={theme.textSecondary}
          {...rest}
          {...(password && { autoCapitalize: "none", autoCorrect: false })}
          secureTextEntry={password && !visible}
          style={[styles.input, { color: theme.text }]}
        />
        {password && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
            hitSlop={8}
            onPress={() => setVisible((v) => !v)}
            style={styles.toggle}
          >
            <ThemedText type="smallBold" themeColor="tint">
              {visible ? "Hide" : "Show"}
            </ThemedText>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.two },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
  },
  input: {
    flex: 1,
    minHeight: 52,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
  toggle: { paddingHorizontal: Spacing.three, paddingVertical: Spacing.two },
});
