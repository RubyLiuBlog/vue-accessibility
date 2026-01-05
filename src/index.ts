import type { App, Plugin } from "vue";
import type { PluginOptions } from "./types";
import { ACCESSIBILITY_OPTIONS_KEY, defaultOptions } from "./types";
import { AccessibilityToolbar } from "./components";

// Import styles
import "./styles/index.css";

/**
 * Vue Accessibility Plugin
 *
 * A comprehensive accessibility plugin for Vue 3 applications.
 * Provides visual aids, speech synthesis, and navigation features.
 *
 * @example
 * // Full mode with UI
 * import AccessibilityPlugin from 'vue-accessibility-plugin'
 * import 'vue-accessibility-plugin/style.css'
 *
 * app.use(AccessibilityPlugin, {
 *   storage: localStorageStrategy,
 *   hotkeys: { toggleToolbar: 'Alt+KeyA' }
 * })
 *
 * @example
 * // Headless mode (custom UI)
 * import { useAccessibility, sessionStorageStrategy } from 'vue-accessibility-plugin'
 *
 * const { state, zoomIn, zoomOut, toggleHighContrast } = useAccessibility({
 *   storage: sessionStorageStrategy
 * })
 */
const VueAccessibilityPlugin: Plugin = {
  install(app: App, options: PluginOptions = {}) {
    // Merge options with defaults
    const mergedOptions: PluginOptions = {
      ...defaultOptions,
      ...options,
      hotkeys: { ...defaultOptions.hotkeys, ...options.hotkeys },
      speech: { ...defaultOptions.speech, ...options.speech },
      targets: { ...defaultOptions.targets, ...options.targets },
      callbacks: { ...defaultOptions.callbacks, ...options.callbacks },
    };

    // Provide options globally
    app.provide(ACCESSIBILITY_OPTIONS_KEY, mergedOptions);

    // Register global component
    app.component("AccessibilityToolbar", AccessibilityToolbar);
  },
};

export default VueAccessibilityPlugin;

// Export plugin install function
export { VueAccessibilityPlugin };

// Export types
export type {
  StorageStrategy,
  SpeechMode,
  AccessibilityState,
  HotkeyConfig,
  SpeechConfig,
  TargetsConfig,
  CallbacksConfig,
  PluginOptions,
} from "./types";

export {
  ACCESSIBILITY_OPTIONS_KEY,
  ACCESSIBILITY_STATE_KEY,
  defaultOptions,
} from "./types";

// Export storage strategies
export {
  sessionStorageStrategy,
  localStorageStrategy,
  memoryStorageStrategy,
  noopStorageStrategy,
} from "./storage";

// Export composables (for headless mode)
export {
  useAccessibility,
  useStorage,
  useZoom,
  useSpeech,
  useVisualAid,
  useReadingGuide,
  useLargeTooltip,
  useKeyboard,
} from "./composables";

export type {
  UseAccessibilityReturn,
  UseZoomOptions,
  UseSpeechOptions,
  UseVisualAidOptions,
  UseReadingGuideOptions,
  UseLargeTooltipOptions,
  UseKeyboardOptions,
} from "./composables";

// Export components
export {
  AccessibilityToolbar,
  AccessibilityTrigger,
  ReadingGuide,
  LargeTooltip,
  // Icons
  IconZoomIn,
  IconZoomOut,
  IconHome,
  IconHighContrast,
  IconLargeCursor,
  IconReadingGuide,
  IconTextOnly,
  IconLargeTooltip,
  IconVolume,
  IconMute,
  IconPointReading,
  IconContinuousReading,
  IconSpeechRate,
  IconReset,
  IconHelp,
  IconClose,
} from "./components";
