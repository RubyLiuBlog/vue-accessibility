import { reactive, computed, type ComputedRef } from "vue";
import type { PluginOptions, AccessibilityState, SpeechMode } from "../types";
import { defaultOptions } from "../types";
import { useStorage } from "./useStorage";
import { useZoom } from "./useZoom";
import { useSpeech } from "./useSpeech";
import { useVisualAid } from "./useVisualAid";
import { useReadingGuide } from "./useReadingGuide";
import { useLargeTooltip } from "./useLargeTooltip";
import { useKeyboard } from "./useKeyboard";

export interface UseAccessibilityReturn {
  // State
  state: AccessibilityState;

  // Computed
  isInitialized: ComputedRef<boolean>;

  // Zoom
  currentZoom: ComputedRef<number>;
  zoomPercentage: ComputedRef<number>;
  canZoomIn: ComputedRef<boolean>;
  canZoomOut: ComputedRef<boolean>;
  zoomIn: () => void;
  zoomOut: () => void;
  setZoom: (zoom: number) => void;
  resetZoom: () => void;

  // Speech
  speechMode: ComputedRef<SpeechMode>;
  speechVolume: ComputedRef<number>;
  speechRate: ComputedRef<number>;
  isReading: ComputedRef<boolean>;
  isMuted: ComputedRef<boolean>;
  speak: (text: string, onEnd?: () => void) => void;
  stopSpeech: () => void;
  toggleSingleRead: () => void;
  toggleContinuousRead: () => void;
  setVolume: (volume: number) => void;
  setRate: (rate: number) => void;
  toggleMute: () => void;

  // Visual aids
  highContrastEnabled: ComputedRef<boolean>;
  textOnlyEnabled: ComputedRef<boolean>;
  largeCursorEnabled: ComputedRef<boolean>;
  toggleHighContrast: () => void;
  toggleTextOnly: () => void;
  toggleLargeCursor: () => void;

  // Reading guide
  readingGuideEnabled: ComputedRef<boolean>;
  readingGuideX: ComputedRef<number>;
  readingGuideY: ComputedRef<number>;
  toggleReadingGuide: () => void;

  // Large tooltip
  largeTooltipEnabled: ComputedRef<boolean>;
  tooltipVisible: ComputedRef<boolean>;
  tooltipContent: ComputedRef<string>;
  tooltipX: ComputedRef<number>;
  tooltipY: ComputedRef<number>;
  toggleLargeTooltip: () => void;

  // Toolbar
  toolbarVisible: ComputedRef<boolean>;
  toggleToolbar: (force?: boolean) => void;
  showToolbar: () => void;
  hideToolbar: () => void;

  // Navigation
  goHome: () => void;
  goBack: () => void;
  goForward: () => void;
  openHelp: () => void;

  // General
  reset: () => void;
  saveState: () => void;
  init: () => void;
}

/**
 * Main composable for accessibility features
 * Can be used in headless mode (without UI components)
 */
export function useAccessibility(
  options: PluginOptions = {}
): UseAccessibilityReturn {
  // Merge with default options
  const mergedOptions = {
    ...defaultOptions,
    ...options,
    hotkeys: { ...defaultOptions.hotkeys, ...options.hotkeys },
    speech: { ...defaultOptions.speech, ...options.speech },
    targets: { ...defaultOptions.targets, ...options.targets },
    callbacks: { ...defaultOptions.callbacks, ...options.callbacks },
  };

  // Initialize storage
  const storage = useStorage(mergedOptions.storageKey, mergedOptions.storage);

  // Reactive state
  const state = reactive<AccessibilityState>({
    isInitialized: false,
    currentZoom: mergedOptions.initialZoom,
    speechMode: "none",
    speechVolume: mergedOptions.initialVolume,
    speechRate: mergedOptions.initialRate,
    highContrastEnabled: false,
    textOnlyEnabled: false,
    largeTooltipEnabled: false,
    readingGuideEnabled: false,
    largeCursorEnabled: false,
    isReading: false,
    toolbarVisible: false,
  });

  // Callback wrapper
  const notifyStateChange = () => {
    mergedOptions.callbacks.onStateChange?.(state);
    saveState();
  };

  // Initialize sub-composables
  const zoom = useZoom({
    initialZoom: mergedOptions.initialZoom,
    target: mergedOptions.targets.zoomTarget,
    onZoomChange: (z) => {
      state.currentZoom = z;
      mergedOptions.callbacks.onZoomChange?.(z);
      notifyStateChange();
    },
  });

  const speech = useSpeech({
    initialVolume: mergedOptions.initialVolume,
    initialRate: mergedOptions.initialRate,
    config: mergedOptions.speech,
    onSpeechToggle: (mode) => {
      state.speechMode = mode;
      mergedOptions.callbacks.onSpeechToggle?.(mode);
      notifyStateChange();
    },
  });

  const visualAid = useVisualAid({
    targets: mergedOptions.targets,
    onFeatureToggle: (feature, enabled) => {
      if (feature === "highContrast") state.highContrastEnabled = enabled;
      if (feature === "textOnly") state.textOnlyEnabled = enabled;
      if (feature === "largeCursor") state.largeCursorEnabled = enabled;
      mergedOptions.callbacks.onFeatureToggle?.(feature, enabled);
      notifyStateChange();
    },
  });

  const readingGuide = useReadingGuide({
    onFeatureToggle: (feature, enabled) => {
      state.readingGuideEnabled = enabled;
      mergedOptions.callbacks.onFeatureToggle?.(feature, enabled);
      notifyStateChange();
    },
  });

  const largeTooltip = useLargeTooltip({
    onFeatureToggle: (feature, enabled) => {
      state.largeTooltipEnabled = enabled;
      mergedOptions.callbacks.onFeatureToggle?.(feature, enabled);
      notifyStateChange();
    },
  });

  // Toolbar visibility
  function toggleToolbar(force?: boolean): void {
    state.toolbarVisible = force !== undefined ? force : !state.toolbarVisible;
    notifyStateChange();
  }

  function showToolbar(): void {
    toggleToolbar(true);
  }

  function hideToolbar(): void {
    toggleToolbar(false);
  }

  // Navigation
  function goHome(): void {
    window.location.href = "/";
  }

  function goBack(): void {
    window.history.back();
  }

  function goForward(): void {
    window.history.forward();
  }

  function openHelp(): void {
    if (mergedOptions.helpPath) {
      window.open(mergedOptions.helpPath, "_blank");
    }
  }

  // Reset all features
  function reset(): void {
    zoom.resetZoom();
    speech.reset();
    visualAid.reset();
    readingGuide.reset();
    largeTooltip.reset();

    state.currentZoom = mergedOptions.initialZoom;
    state.speechMode = "none";
    state.speechVolume = mergedOptions.initialVolume;
    state.speechRate = mergedOptions.initialRate;
    state.highContrastEnabled = false;
    state.textOnlyEnabled = false;
    state.largeTooltipEnabled = false;
    state.readingGuideEnabled = false;
    state.largeCursorEnabled = false;
    state.isReading = false;

    storage.clearState();
    notifyStateChange();
  }

  // Save state to storage
  function saveState(): void {
    storage.saveState({
      currentZoom: state.currentZoom,
      speechMode: state.speechMode,
      speechVolume: state.speechVolume,
      speechRate: state.speechRate,
      highContrastEnabled: state.highContrastEnabled,
      textOnlyEnabled: state.textOnlyEnabled,
      largeTooltipEnabled: state.largeTooltipEnabled,
      readingGuideEnabled: state.readingGuideEnabled,
      largeCursorEnabled: state.largeCursorEnabled,
      toolbarVisible: state.toolbarVisible,
    });
  }

  // Initialize from stored state
  function init(): void {
    if (state.isInitialized) return;

    // Initialize speech synthesis
    speech.initSpeech();

    // Load stored state
    const stored = storage.loadState();
    if (stored) {
      // Restore zoom
      if (stored.currentZoom !== undefined) {
        zoom.initZoom(stored.currentZoom);
        state.currentZoom = stored.currentZoom;
      }

      // Restore speech settings
      if (stored.speechVolume !== undefined) {
        speech.setVolume(stored.speechVolume);
        state.speechVolume = stored.speechVolume;
      }
      if (stored.speechRate !== undefined) {
        speech.setRate(stored.speechRate);
        state.speechRate = stored.speechRate;
      }

      // Restore visual aids
      visualAid.init({
        highContrastEnabled: stored.highContrastEnabled,
        textOnlyEnabled: stored.textOnlyEnabled,
        largeCursorEnabled: stored.largeCursorEnabled,
      });
      state.highContrastEnabled = stored.highContrastEnabled || false;
      state.textOnlyEnabled = stored.textOnlyEnabled || false;
      state.largeCursorEnabled = stored.largeCursorEnabled || false;

      // Restore reading guide
      if (stored.readingGuideEnabled) {
        readingGuide.setEnabled(true);
        state.readingGuideEnabled = true;
      }

      // Restore large tooltip
      if (stored.largeTooltipEnabled) {
        largeTooltip.setEnabled(true);
        state.largeTooltipEnabled = true;
      }

      // Restore toolbar visibility
      if (stored.toolbarVisible !== undefined) {
        state.toolbarVisible = stored.toolbarVisible;
      }
    }

    state.isInitialized = true;
  }

  // Setup keyboard shortcuts
  useKeyboard({
    hotkeys: mergedOptions.hotkeys,
    handlers: {
      toggleToolbar: () => toggleToolbar(),
      zoomIn: () => zoom.zoomIn(),
      zoomOut: () => zoom.zoomOut(),
      toggleHighContrast: () => visualAid.toggleHighContrast(),
      toggleTextOnly: () => visualAid.toggleTextOnly(),
      toggleLargeCursor: () => visualAid.toggleLargeCursor(),
      toggleReadingGuide: () => readingGuide.toggle(),
      toggleLargeTooltip: () => largeTooltip.toggle(),
      toggleSingleRead: () => speech.toggleSingleRead(),
      toggleContinuousRead: () => speech.toggleContinuousRead(),
      stopSpeech: () => speech.stopSpeech(),
      reset: () => reset(),
    },
  });

  return {
    // State
    state,

    // Computed
    isInitialized: computed(() => state.isInitialized),

    // Zoom
    currentZoom: computed(() => state.currentZoom),
    zoomPercentage: zoom.zoomPercentage,
    canZoomIn: zoom.canZoomIn,
    canZoomOut: zoom.canZoomOut,
    zoomIn: zoom.zoomIn,
    zoomOut: zoom.zoomOut,
    setZoom: zoom.setZoom,
    resetZoom: zoom.resetZoom,

    // Speech
    speechMode: computed(() => state.speechMode),
    speechVolume: computed(() => state.speechVolume),
    speechRate: computed(() => state.speechRate),
    isReading: computed(() => speech.isReading.value),
    isMuted: speech.isMuted,
    speak: speech.speak,
    stopSpeech: speech.stopSpeech,
    toggleSingleRead: speech.toggleSingleRead,
    toggleContinuousRead: speech.toggleContinuousRead,
    setVolume: (v: number) => {
      speech.setVolume(v);
      state.speechVolume = v;
      notifyStateChange();
    },
    setRate: (r: number) => {
      speech.setRate(r);
      state.speechRate = r;
      notifyStateChange();
    },
    toggleMute: speech.toggleMute,

    // Visual aids
    highContrastEnabled: computed(() => state.highContrastEnabled),
    textOnlyEnabled: computed(() => state.textOnlyEnabled),
    largeCursorEnabled: computed(() => state.largeCursorEnabled),
    toggleHighContrast: visualAid.toggleHighContrast,
    toggleTextOnly: visualAid.toggleTextOnly,
    toggleLargeCursor: visualAid.toggleLargeCursor,

    // Reading guide
    readingGuideEnabled: computed(() => state.readingGuideEnabled),
    readingGuideX: computed(() => readingGuide.mouseX.value),
    readingGuideY: computed(() => readingGuide.mouseY.value),
    toggleReadingGuide: readingGuide.toggle,

    // Large tooltip
    largeTooltipEnabled: computed(() => state.largeTooltipEnabled),
    tooltipVisible: computed(() => largeTooltip.visible.value),
    tooltipContent: computed(() => largeTooltip.content.value),
    tooltipX: computed(() => largeTooltip.positionX.value),
    tooltipY: computed(() => largeTooltip.positionY.value),
    toggleLargeTooltip: largeTooltip.toggle,

    // Toolbar
    toolbarVisible: computed(() => state.toolbarVisible),
    toggleToolbar,
    showToolbar,
    hideToolbar,

    // Navigation
    goHome,
    goBack,
    goForward,
    openHelp,

    // General
    reset,
    saveState,
    init,
  };
}
