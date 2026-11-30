import { IngredientItem } from "@/components/ingredient-item";
import { RecipeTimer } from "@/components/recipe-timer";
import { ScaleSlider } from "@/components/scale-slider";
import { ThemedView } from "@/components/themed-view";
import { UnitToggle } from "@/components/unit-toggle";
import { settingsStore$ } from "@/store/settings-store";
import { Recipe } from "@/types/breakfast";
import { formatAmount, scaleIngredient } from "@/utils/recipe-scaler";
import { formatMetricAmount, toUnitSystem } from "@/utils/unit-converter";
import { useValue } from "@legendapp/state/react";
import { ScrollView, StyleSheet } from "react-native";

interface IngredientsTabProps {
  recipe: Recipe;
  scaleFactor: number;
  onScaleChange: (value: number) => void;
  checkedIngredients: Set<number>;
  onToggleIngredient: (index: number) => void;
  isActive: boolean;
  startTime?: number;
  prepEndTime?: number;
  onSwitchToCook?: () => void;
  onSwitchToPrep?: () => void;
  backgroundColor: string;
}

export function IngredientsTab({
  recipe,
  scaleFactor,
  onScaleChange,
  checkedIngredients,
  onToggleIngredient,
  isActive,
  startTime,
  prepEndTime,
  onSwitchToCook,
  onSwitchToPrep,
  backgroundColor,
}: IngredientsTabProps) {
  const unitSystem = useValue(settingsStore$.unitSystem) ?? "imperial";

  return (
    <ScrollView style={styles.content}>
      <ThemedView style={{ backgroundColor }}>
        {isActive && startTime && (
          <RecipeTimer
            startTime={startTime}
            prepEndTime={prepEndTime}
            onSwitchToCook={onSwitchToCook}
            onSwitchToPrep={onSwitchToPrep}
          />
        )}

        <ScaleSlider value={scaleFactor} onValueChange={onScaleChange} />
        <UnitToggle />

        <ThemedView style={styles.ingredientsList}>
          {recipe.ingredients.map((ingredient, index) => {
            const scaledAmount = scaleIngredient(
              ingredient.amount,
              scaleFactor,
              ingredient.category,
            );
            const quantity = toUnitSystem(
              scaledAmount,
              ingredient.unit,
              ingredient.name,
              unitSystem,
            );
            const formattedAmount = quantity.isMetric
              ? formatMetricAmount(quantity.amount)
              : formatAmount(quantity.amount);

            return (
              <IngredientItem
                key={index}
                testID={`ingredient-${index}`}
                name={ingredient.name}
                amount={formattedAmount}
                unit={quantity.unit}
                checked={checkedIngredients.has(index)}
                onToggle={() => onToggleIngredient(index)}
              />
            );
          })}
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  ingredientsList: {
    paddingVertical: 8,
  },
});
