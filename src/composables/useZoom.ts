import { ref, computed, type Ref } from "vue";

export interface UseZoomOptions {
  initialZoom?: number;
  minZoom?: number;
  maxZoom?: number;
  step?: number;
  target?: string;
  onZoomChange?: (zoom: number) => void;
}

/**
 * Composable for managing page zoom functionality
 */
export function useZoom(options: UseZoomOptions = {}) {
  const {
    initialZoom = 1,
    minZoom = 0.5,
    maxZoom = 3,
    step = 0.1,
    target = "body",
    onZoomChange,
  } = options;

  const currentZoom: Ref<number> = ref(initialZoom);

  const canZoomIn = computed(() => currentZoom.value < maxZoom);
  const canZoomOut = computed(() => currentZoom.value > minZoom);
  const zoomPercentage = computed(() => Math.round(currentZoom.value * 100));

  /**
   * Apply zoom to target element
   */
  function applyZoom(): void {
    const targetEl = document.querySelector(target) as HTMLElement;
    if (targetEl) {
      targetEl.style.zoom = String(currentZoom.value);
    }
    onZoomChange?.(currentZoom.value);
  }

  /**
   * Set zoom to specific value
   */
  function setZoom(zoom: number): void {
    currentZoom.value = Math.max(minZoom, Math.min(maxZoom, zoom));
    applyZoom();
  }

  /**
   * Zoom in by step
   */
  function zoomIn(): void {
    if (canZoomIn.value) {
      setZoom(Math.round((currentZoom.value + step) * 10) / 10);
    }
  }

  /**
   * Zoom out by step
   */
  function zoomOut(): void {
    if (canZoomOut.value) {
      setZoom(Math.round((currentZoom.value - step) * 10) / 10);
    }
  }

  /**
   * Reset zoom to initial value
   */
  function resetZoom(): void {
    setZoom(initialZoom);
  }

  /**
   * Initialize zoom from stored value
   */
  function initZoom(storedZoom?: number): void {
    if (storedZoom !== undefined) {
      currentZoom.value = storedZoom;
    }
    applyZoom();
  }

  return {
    currentZoom,
    canZoomIn,
    canZoomOut,
    zoomPercentage,
    setZoom,
    zoomIn,
    zoomOut,
    resetZoom,
    initZoom,
  };
}
