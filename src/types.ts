/**
 * Storage strategy interface for pluggable persistence
 */
export interface StorageStrategy {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

/**
 * Speech mode options
 */
export type SpeechMode = "none" | "single" | "continuous";

/**
 * Accessibility state interface
 */
export interface AccessibilityState {
  isInitialized: boolean;
  currentZoom: number;
  speechMode: SpeechMode;
  speechVolume: number;
  speechRate: number;
  highContrastEnabled: boolean;
  textOnlyEnabled: boolean;
  largeTooltipEnabled: boolean;
  readingGuideEnabled: boolean;
  largeCursorEnabled: boolean;
  isReading: boolean;
  toolbarVisible: boolean;
}

/**
 * Hotkey configuration
 */
export interface HotkeyConfig {
  toggleToolbar?: string;
  zoomIn?: string;
  zoomOut?: string;
  toggleHighContrast?: string;
  toggleTextOnly?: string;
  toggleLargeCursor?: string;
  toggleReadingGuide?: string;
  toggleLargeTooltip?: string;
  toggleSingleRead?: string;
  toggleContinuousRead?: string;
  stopSpeech?: string;
  reset?: string;
}

/**
 * Speech configuration
 */
export interface SpeechConfig {
  lang?: string;
  pitch?: number;
  voiceIndex?: number;
}

/**
 * Target elements configuration
 */
export interface TargetsConfig {
  zoomTarget?: string;
  contrastTarget?: string;
  textOnlyTarget?: string;
  largeCursorTarget?: string;
}

/**
 * Callback functions
 */
export interface CallbacksConfig {
  onStateChange?: (state: AccessibilityState) => void;
  onZoomChange?: (zoom: number) => void;
  onSpeechToggle?: (mode: SpeechMode) => void;
  onFeatureToggle?: (feature: string, enabled: boolean) => void;
}

/**
 * Plugin options interface
 */
export interface PluginOptions {
  /** Storage strategy for state persistence */
  storage?: StorageStrategy;
  /** Hotkey bindings */
  hotkeys?: HotkeyConfig;
  /** Speech synthesis configuration */
  speech?: SpeechConfig;
  /** Target elements for various features */
  targets?: TargetsConfig;
  /** Callback functions */
  callbacks?: CallbacksConfig;
  /** Path to help page */
  helpPath?: string;
  /** Storage key prefix */
  storageKey?: string;
  /** Initial zoom level */
  initialZoom?: number;
  /** Initial speech volume (0-1) */
  initialVolume?: number;
  /** Initial speech rate (0.5-2) */
  initialRate?: number;
  /** Teleport target for toolbar */
  teleportTo?: string;
  /** Z-index for toolbar */
  zIndex?: number;
}

/**
 * Default plugin options
 */
export const defaultOptions: Required<PluginOptions> = {
  storage: {
    get: () => null,
    set: () => {},
    remove: () => {},
  },
  hotkeys: {
    toggleToolbar: "Alt+KeyA",
    zoomIn: "Alt+Equal",
    zoomOut: "Alt+Minus",
    toggleHighContrast: "Alt+KeyC",
    toggleTextOnly: "Alt+KeyT",
    toggleLargeCursor: "Alt+KeyM",
    toggleReadingGuide: "Alt+KeyG",
    toggleLargeTooltip: "Alt+KeyL",
    toggleSingleRead: "Alt+KeyS",
    toggleContinuousRead: "Alt+KeyR",
    stopSpeech: "Escape",
    reset: "Alt+KeyX",
  },
  speech: {
    lang: "zh-CN",
    pitch: 1,
    voiceIndex: -1,
  },
  targets: {
    zoomTarget: "body",
    contrastTarget: "body",
    textOnlyTarget: "body",
    largeCursorTarget: "body",
  },
  callbacks: {},
  helpPath: "",
  storageKey: "vue-accessibility-plugin",
  initialZoom: 1,
  initialVolume: 0.7,
  initialRate: 1,
  teleportTo: "body",
  zIndex: 99999,
};

/**
 * Injection key for plugin options
 */
export const ACCESSIBILITY_OPTIONS_KEY = Symbol("accessibility-options");

/**
 * Injection key for accessibility state
 */
export const ACCESSIBILITY_STATE_KEY = Symbol("accessibility-state");
