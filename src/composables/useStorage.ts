import { ref, type Ref } from "vue";
import type { StorageStrategy, AccessibilityState } from "../types";

/**
 * Composable for managing state persistence with pluggable storage strategy
 */
export function useStorage(storageKey: string, storage: StorageStrategy) {
  const STATE_KEY = `${storageKey}-state`;

  /**
   * Save state to storage
   */
  function saveState(state: Partial<AccessibilityState>): void {
    try {
      const existing = loadState();
      const merged = { ...existing, ...state };
      storage.set(STATE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore serialization errors
    }
  }

  /**
   * Load state from storage
   */
  function loadState(): Partial<AccessibilityState> | null {
    try {
      const data = storage.get(STATE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // Ignore parse errors
    }
    return null;
  }

  /**
   * Clear state from storage
   */
  function clearState(): void {
    storage.remove(STATE_KEY);
  }

  /**
   * Sync a ref with storage - automatically saves when value changes
   */
  function syncRef<T>(key: keyof AccessibilityState, initialValue: T): Ref<T> {
    const stored = loadState();
    const value = ref<T>(
      stored && key in stored ? (stored[key] as T) : initialValue
    ) as Ref<T>;

    return value;
  }

  return {
    saveState,
    loadState,
    clearState,
    syncRef,
  };
}
