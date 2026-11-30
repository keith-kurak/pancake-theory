export type UnitSystem = "imperial" | "metric";

const ML_PER_UNIT: Record<string, number> = {
  cup: 236.6,
  cups: 236.6,
  tbsp: 14.79,
  tsp: 4.93,
};

/**
 * Grams per US cup for ingredients that bakers usually weigh.
 * Order matters: the first match wins, so "buttermilk" must come before "butter"
 * and the specific sugars before plain "sugar".
 */
const GRAMS_PER_CUP: [pattern: RegExp, grams: number][] = [
  [/buttermilk/, 0],
  [/whole wheat flour/, 120],
  [/flour/, 125],
  [/confectioners|powdered sugar/, 120],
  [/brown sugar/, 213],
  [/sugar/, 200],
  [/butter/, 227],
];

function gramsPerCup(name: string): number | undefined {
  const lower = name.toLowerCase();
  for (const [pattern, grams] of GRAMS_PER_CUP) {
    if (pattern.test(lower)) {
      return grams > 0 ? grams : undefined;
    }
  }
  return undefined;
}

/** Round metric quantities to amounts that are practical to measure. */
function roundMetric(value: number): number {
  if (value < 5) return Math.round(value * 2) / 2;
  if (value < 100) return Math.round(value);
  return Math.round(value / 5) * 5;
}

export interface DisplayQuantity {
  amount: number;
  unit: string;
  /** True when the amount is already rounded for display and must not get fractions. */
  isMetric: boolean;
}

/**
 * Convert a US volume measurement to metric.
 * Flour, sugar, and butter become grams; other volumes become millilitres.
 * Units that are not volumes (for example "large" eggs) stay the same.
 */
export function toUnitSystem(
  amount: number,
  unit: string,
  ingredientName: string,
  system: UnitSystem,
): DisplayQuantity {
  const mlPerUnit = ML_PER_UNIT[unit.toLowerCase()];
  if (system === "imperial" || mlPerUnit === undefined) {
    return { amount, unit, isMetric: false };
  }

  const ml = amount * mlPerUnit;
  const grams = gramsPerCup(ingredientName);
  if (grams !== undefined) {
    return {
      amount: roundMetric((ml / ML_PER_UNIT.cup) * grams),
      unit: "g",
      isMetric: true,
    };
  }
  return { amount: roundMetric(ml), unit: "ml", isMetric: true };
}

/** Format a metric amount: whole numbers, or one decimal for small amounts. */
export function formatMetricAmount(amount: number): string {
  if (amount === 0) return "0";
  return Number.isInteger(amount) ? amount.toString() : amount.toFixed(1);
}
