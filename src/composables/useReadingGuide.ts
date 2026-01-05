import { ref, onUnmounted, type Ref } from "vue";

export interface UseReadingGuideOptions {
  onFeatureToggle?: (feature: string, enabled: boolean) => void;
}

/**
 * Composable for managing reading guide (crosshair lines) functionality
 */
export function useReadingGuide(options: UseReadingGuideOptions = {}) {
  const { onFeatureToggle } = options;

  const enabled: Ref<boolean> = ref(false);
  const mouseX: Ref<number> = ref(0);
  const mouseY: Ref<number> = ref(0);

  let mouseMoveHandler: ((e: MouseEvent) => void) | null = null;
  let touchMoveHandler: ((e: TouchEvent) => void) | null = null;

  /**
   * Handle mouse move
   */
  function handleMouseMove(e: MouseEvent): void {
    mouseX.value = e.clientX;
    mouseY.value = e.clientY;
  }

  /**
   * Handle touch move
   */
  function handleTouchMove(e: TouchEvent): void {
    const touch = e.touches[0];
    if (touch) {
      mouseX.value = touch.clientX;
      mouseY.value = touch.clientY;
    }
  }

  /**
   * Enable reading guide
   */
  function enable(): void {
    if (enabled.value) return;

    enabled.value = true;
    mouseMoveHandler = handleMouseMove;
    touchMoveHandler = handleTouchMove;

    document.addEventListener("mousemove", mouseMoveHandler);
    document.addEventListener("touchmove", touchMoveHandler, { passive: true });

    onFeatureToggle?.("readingGuide", true);
  }

  /**
   * Disable reading guide
   */
  function disable(): void {
    if (!enabled.value) return;

    enabled.value = false;

    if (mouseMoveHandler) {
      document.removeEventListener("mousemove", mouseMoveHandler);
      mouseMoveHandler = null;
    }

    if (touchMoveHandler) {
      document.removeEventListener("touchmove", touchMoveHandler);
      touchMoveHandler = null;
    }

    onFeatureToggle?.("readingGuide", false);
  }

  /**
   * Toggle reading guide
   */
  function toggle(): void {
    if (enabled.value) {
      disable();
    } else {
      enable();
    }
  }

  /**
   * Set reading guide state
   */
  function setEnabled(value: boolean): void {
    if (value) {
      enable();
    } else {
      disable();
    }
  }

  /**
   * Reset reading guide
   */
  function reset(): void {
    disable();
    mouseX.value = 0;
    mouseY.value = 0;
  }

  // Cleanup on unmount
  onUnmounted(() => {
    disable();
  });

  return {
    enabled,
    mouseX,
    mouseY,
    enable,
    disable,
    toggle,
    setEnabled,
    reset,
  };
}
