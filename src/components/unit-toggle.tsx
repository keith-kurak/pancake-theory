import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { settingsActions, settingsStore$ } from "@/store/settings-store";
import type { UnitSystem } from "@/utils/unit-converter";
import { useValue } from "@legendapp/state/react";
import * as Haptics from "expo-haptics";
import { Pressable, StyleSheet } from "react-native";

const OPTIONS: { value: UnitSystem; label: string }[] = [
  { value: "imperial", label: "US" },
  { value: "metric", label: "Metric" },
];

/** Segmented control that switches ingredient amounts between US and metric units. */
export function UnitToggle({ label = "Units" }: { label?: string }) {
  const unitSystem = useValue(settingsStore$.unitSystem) ?? "imperial";
  const tintColor = useThemeColor({}, "tint");

  const select = (value: UnitSystem) => {
    if (value === unitSystem) return;
    Haptics.selectionAsync();
    settingsActions.setUnitSystem(value);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>{label}</ThemedText>
      <ThemedView style={[styles.segment, { borderColor: tintColor }]}>
        {OPTIONS.map((option) => {
          const selected = option.value === unitSystem;
          return (
            <Pressable
              key={option.value}
              testID={`unit-toggle-${option.value}`}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => select(option.value)}
              style={[
                styles.option,
                selected && { backgroundColor: tintColor },
              ]}
            >
              <ThemedText
                style={[styles.optionText, selected && styles.selectedText]}
              >
                {option.label}
              </ThemedText>
            </Pressable>
          );
        })}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(128, 128, 128, 0.2)",
    backgroundColor: "transparent",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  segment: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "transparent",
  },
  option: {
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "600",
  },
  selectedText: {
    color: "#fff",
  },
});
