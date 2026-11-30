import type { UnitSystem } from "@/utils/unit-converter";
import { observable } from "@legendapp/state";
import { observablePersistSqlite } from "@legendapp/state/persist-plugins/expo-sqlite";
import { syncObservable } from "@legendapp/state/sync";
import Storage from "expo-sqlite/kv-store";

interface SettingsStore {
  unitSystem: UnitSystem;
}

export const settingsStore$ = observable<SettingsStore>({
  unitSystem: "imperial",
});

syncObservable(settingsStore$, {
  persist: {
    name: "settingsStore",
    plugin: observablePersistSqlite(Storage),
  },
});

export const settingsActions = {
  setUnitSystem: (unitSystem: UnitSystem) => {
    settingsStore$.unitSystem.set(unitSystem);
  },
};
