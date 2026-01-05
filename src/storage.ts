import type { StorageStrategy } from "./types";

/**
 * Session storage strategy - state persists for the browser session
 */
export const sessionStorageStrategy: StorageStrategy = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // Ignore storage errors (e.g., quota exceeded, private mode)
    }
  },
  remove(key: string): void {
    try {
      sessionStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  },
};

/**
 * Local storage strategy - state persists across browser sessions
 */
export const localStorageStrategy: StorageStrategy = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors (e.g., quota exceeded, private mode)
    }
  },
  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  },
};

/**
 * Memory storage strategy - state only persists in memory (no persistence)
 */
export const memoryStorageStrategy: StorageStrategy = (() => {
  const storage = new Map<string, string>();

  return {
    get(key: string): string | null {
      return storage.get(key) ?? null;
    },
    set(key: string, value: string): void {
      storage.set(key, value);
    },
    remove(key: string): void {
      storage.delete(key);
    },
  };
})();

/**
 * No-op storage strategy - does nothing (useful for testing or when persistence is not needed)
 */
export const noopStorageStrategy: StorageStrategy = {
  get(): string | null {
    return null;
  },
  set(): void {
    // No-op
  },
  remove(): void {
    // No-op
  },
};
