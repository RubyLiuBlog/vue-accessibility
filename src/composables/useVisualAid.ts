import { ref, type Ref } from "vue";
import type { TargetsConfig } from "../types";

export interface UseVisualAidOptions {
  targets?: TargetsConfig;
  onFeatureToggle?: (feature: string, enabled: boolean) => void;
}

const LARGE_CURSOR_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cpath d='M4,0 L4,24 L9.5,18.5 L14,28 L18,26 L13.5,16 L20,16 Z' fill='%23000' stroke='%23fff' stroke-width='1'/%3E%3C/svg%3E") 0 0, auto`;

/**
 * Composable for managing visual aid features (high contrast, text only, large cursor)
 */
export function useVisualAid(options: UseVisualAidOptions = {}) {
  const { targets = {}, onFeatureToggle } = options;
  const {
    contrastTarget = "body",
    textOnlyTarget = "body",
    largeCursorTarget = "body",
  } = targets;

  const highContrastEnabled: Ref<boolean> = ref(false);
  const textOnlyEnabled: Ref<boolean> = ref(false);
  const largeCursorEnabled: Ref<boolean> = ref(false);

  /**
   * Apply high contrast mode
   */
  function applyHighContrast(enabled: boolean): void {
    const target = document.querySelector(contrastTarget);
    if (target) {
      if (enabled) {
        target.classList.add("a11y-high-contrast");
      } else {
        target.classList.remove("a11y-high-contrast");
      }
    }
  }

  /**
   * Toggle high contrast mode
   */
  function toggleHighContrast(): void {
    highContrastEnabled.value = !highContrastEnabled.value;
    applyHighContrast(highContrastEnabled.value);
    onFeatureToggle?.("highContrast", highContrastEnabled.value);
  }

  /**
   * Apply text only mode
   */
  function applyTextOnly(enabled: boolean): void {
    const target = document.querySelector(textOnlyTarget);
    if (target) {
      if (enabled) {
        target.classList.add("a11y-text-only");
      } else {
        target.classList.remove("a11y-text-only");
      }
    }
  }

  /**
   * Toggle text only mode
   */
  function toggleTextOnly(): void {
    textOnlyEnabled.value = !textOnlyEnabled.value;
    applyTextOnly(textOnlyEnabled.value);
    onFeatureToggle?.("textOnly", textOnlyEnabled.value);
  }

  /**
   * Apply large cursor
   */
  function applyLargeCursor(enabled: boolean): void {
    const target = document.querySelector(largeCursorTarget) as HTMLElement;
    if (target) {
      if (enabled) {
        target.classList.add("a11y-large-cursor");
        target.style.cursor = LARGE_CURSOR_SVG;
      } else {
        target.classList.remove("a11y-large-cursor");
        target.style.cursor = "";
      }
    }
  }

  /**
   * Toggle large cursor
   */
  function toggleLargeCursor(): void {
    largeCursorEnabled.value = !largeCursorEnabled.value;
    applyLargeCursor(largeCursorEnabled.value);
    onFeatureToggle?.("largeCursor", largeCursorEnabled.value);
  }

  /**
   * Set high contrast state
   */
  function setHighContrast(enabled: boolean): void {
    highContrastEnabled.value = enabled;
    applyHighContrast(enabled);
  }

  /**
   * Set text only state
   */
  function setTextOnly(enabled: boolean): void {
    textOnlyEnabled.value = enabled;
    applyTextOnly(enabled);
  }

  /**
   * Set large cursor state
   */
  function setLargeCursor(enabled: boolean): void {
    largeCursorEnabled.value = enabled;
    applyLargeCursor(enabled);
  }

  /**
   * Initialize from stored state
   */
  function init(stored: {
    highContrastEnabled?: boolean;
    textOnlyEnabled?: boolean;
    largeCursorEnabled?: boolean;
  }): void {
    if (stored.highContrastEnabled) setHighContrast(true);
    if (stored.textOnlyEnabled) setTextOnly(true);
    if (stored.largeCursorEnabled) setLargeCursor(true);
  }

  /**
   * Reset all visual aids
   */
  function reset(): void {
    setHighContrast(false);
    setTextOnly(false);
    setLargeCursor(false);
  }

  return {
    highContrastEnabled,
    textOnlyEnabled,
    largeCursorEnabled,
    toggleHighContrast,
    toggleTextOnly,
    toggleLargeCursor,
    setHighContrast,
    setTextOnly,
    setLargeCursor,
    init,
    reset,
  };
}
