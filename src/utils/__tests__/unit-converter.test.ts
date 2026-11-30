import { formatMetricAmount, toUnitSystem } from "../unit-converter";

describe("toUnitSystem", () => {
  it("returns the original quantity in imperial mode", () => {
    expect(toUnitSystem(2, "cups", "All-purpose flour", "imperial")).toEqual({
      amount: 2,
      unit: "cups",
      isMetric: false,
    });
  });

  it("converts flour to grams", () => {
    expect(toUnitSystem(2, "cups", "All-purpose flour", "metric")).toEqual({
      amount: 250,
      unit: "g",
      isMetric: true,
    });
  });

  it("converts butter in tablespoons to grams", () => {
    expect(toUnitSystem(4, "tbsp", "Unsalted butter (melted)", "metric").amount).toBe(57);
  });

  it("treats buttermilk as a liquid, not as butter", () => {
    expect(toUnitSystem(2.25, "cups", "Buttermilk", "metric")).toEqual({
      amount: 530,
      unit: "ml",
      isMetric: true,
    });
  });

  it("converts small spoon amounts to millilitres", () => {
    expect(toUnitSystem(0.5, "tsp", "Salt", "metric")).toEqual({
      amount: 2.5,
      unit: "ml",
      isMetric: true,
    });
  });

  it("keeps count units unchanged", () => {
    expect(toUnitSystem(2, "large", "Eggs", "metric")).toEqual({
      amount: 2,
      unit: "large",
      isMetric: false,
    });
  });
});

describe("formatMetricAmount", () => {
  it("formats whole and half amounts", () => {
    expect(formatMetricAmount(250)).toBe("250");
    expect(formatMetricAmount(2.5)).toBe("2.5");
  });
});
