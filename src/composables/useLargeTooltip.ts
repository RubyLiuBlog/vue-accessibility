import { ref, onUnmounted, type Ref } from "vue";

export interface UseLargeTooltipOptions {
  onFeatureToggle?: (feature: string, enabled: boolean) => void;
}

/**
 * Composable for managing large tooltip functionality
 */
export function useLargeTooltip(options: UseLargeTooltipOptions = {}) {
  const { onFeatureToggle } = options;

  const enabled: Ref<boolean> = ref(false);
  const visible: Ref<boolean> = ref(false);
  const content: Ref<string> = ref("");
  const positionX: Ref<number> = ref(0);
  const positionY: Ref<number> = ref(0);

  let hoverHandler: ((e: MouseEvent) => void) | null = null;
  let leaveHandler: ((e: MouseEvent) => void) | null = null;
  let scrollHandler: (() => void) | null = null;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  /**
   * Get text content from element
   */
  function getElementText(element: HTMLElement): string {
    // Skip accessibility toolbar elements
    if (element.closest("#a11y-toolbar") || element.closest(".a11y-toolbar")) {
      return "";
    }

    // Skip non-content elements
    const skipTags = [
      "SCRIPT",
      "STYLE",
      "NOSCRIPT",
      "IFRAME",
      "OBJECT",
      "EMBED",
    ];
    if (skipTags.includes(element.tagName)) return "";

    // Get aria-label first
    const ariaLabel = element.getAttribute("aria-label");
    if (ariaLabel) return ariaLabel;

    // Get title attribute
    const title = element.getAttribute("title");
    if (title) return title;

    // Get alt text for images
    if (element.tagName === "IMG") {
      return (element as HTMLImageElement).alt || "";
    }

    // Get placeholder for inputs
    if (element.tagName === "INPUT") {
      const input = element as HTMLInputElement;
      return input.placeholder || input.value || "";
    }

    // Get text content
    return element.textContent?.trim().slice(0, 500) || "";
  }

  /**
   * Handle mouse hover
   */
  function handleHover(e: MouseEvent): void {
    if (!enabled.value) return;

    const target = e.target as HTMLElement;
    const text = getElementText(target);

    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    if (!text) {
      visible.value = false;
      return;
    }

    debounceTimer = setTimeout(() => {
      content.value = text;
      updatePosition(e.clientX, e.clientY);
      visible.value = true;
    }, 100);
  }

  /**
   * Handle mouse leave
   */
  function handleLeave(): void {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    visible.value = false;
  }

  /**
   * Update tooltip position
   */
  function updatePosition(x: number, y: number): void {
    const padding = 20;
    const tooltipWidth = 300; // Approximate width
    const tooltipHeight = 100; // Approximate height

    // Position above cursor by default
    positionX.value = Math.min(x, window.innerWidth - tooltipWidth - padding);
    positionY.value = Math.max(y - tooltipHeight - padding, padding);
  }

  /**
   * Handle scroll - hide tooltip
   */
  function handleScroll(): void {
    visible.value = false;
  }

  /**
   * Enable large tooltip
   */
  function enable(): void {
    if (enabled.value) return;

    enabled.value = true;
    hoverHandler = handleHover;
    leaveHandler = handleLeave;
    scrollHandler = handleScroll;

    document.addEventListener("mouseover", hoverHandler);
    document.addEventListener("mouseout", leaveHandler);
    window.addEventListener("scroll", scrollHandler, { passive: true });

    onFeatureToggle?.("largeTooltip", true);
  }

  /**
   * Disable large tooltip
   */
  function disable(): void {
    if (!enabled.value) return;

    enabled.value = false;
    visible.value = false;

    if (hoverHandler) {
      document.removeEventListener("mouseover", hoverHandler);
      hoverHandler = null;
    }

    if (leaveHandler) {
      document.removeEventListener("mouseout", leaveHandler);
      leaveHandler = null;
    }

    if (scrollHandler) {
      window.removeEventListener("scroll", scrollHandler);
      scrollHandler = null;
    }

    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }

    onFeatureToggle?.("largeTooltip", false);
  }

  /**
   * Toggle large tooltip
   */
  function toggle(): void {
    if (enabled.value) {
      disable();
    } else {
      enable();
    }
  }

  /**
   * Set enabled state
   */
  function setEnabled(value: boolean): void {
    if (value) {
      enable();
    } else {
      disable();
    }
  }

  /**
   * Reset large tooltip
   */
  function reset(): void {
    disable();
    content.value = "";
  }

  // Cleanup on unmount
  onUnmounted(() => {
    disable();
  });

  return {
    enabled,
    visible,
    content,
    positionX,
    positionY,
    enable,
    disable,
    toggle,
    setEnabled,
    reset,
  };
}
