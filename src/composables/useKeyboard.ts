import { onMounted, onUnmounted } from "vue";
import type { HotkeyConfig } from "../types";

export interface UseKeyboardOptions {
  hotkeys?: HotkeyConfig;
  handlers: {
    toggleToolbar?: () => void;
    zoomIn?: () => void;
    zoomOut?: () => void;
    toggleHighContrast?: () => void;
    toggleTextOnly?: () => void;
    toggleLargeCursor?: () => void;
    toggleReadingGuide?: () => void;
    toggleLargeTooltip?: () => void;
    toggleSingleRead?: () => void;
    toggleContinuousRead?: () => void;
    stopSpeech?: () => void;
    reset?: () => void;
  };
}

/**
 * Parse hotkey string into key components
 */
function parseHotkey(hotkey: string): {
  altKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  metaKey: boolean;
  code: string;
} {
  const parts = hotkey.split("+");
  const lastPart = parts[parts.length - 1];
  return {
    altKey: parts.includes("Alt"),
    ctrlKey: parts.includes("Ctrl") || parts.includes("Control"),
    shiftKey: parts.includes("Shift"),
    metaKey: parts.includes("Meta") || parts.includes("Cmd"),
    code: lastPart ?? "",
  };
}

/**
 * Check if keyboard event matches hotkey
 */
function matchesHotkey(event: KeyboardEvent, hotkey: string): boolean {
  const parsed = parseHotkey(hotkey);

  return (
    event.code === parsed.code &&
    event.altKey === parsed.altKey &&
    event.ctrlKey === parsed.ctrlKey &&
    event.shiftKey === parsed.shiftKey &&
    event.metaKey === parsed.metaKey
  );
}

/**
 * Composable for managing keyboard shortcuts
 */
export function useKeyboard(options: UseKeyboardOptions) {
  const { hotkeys = {}, handlers } = options;

  let keydownHandler: ((e: KeyboardEvent) => void) | null = null;

  /**
   * Handle keydown event
   */
  function handleKeydown(e: KeyboardEvent): void {
    // Skip if user is typing in an input
    const target = e.target as HTMLElement;
    if (
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.isContentEditable
    ) {
      return;
    }

    // Check each hotkey
    const hotkeyMap: [keyof HotkeyConfig, keyof typeof handlers][] = [
      ["toggleToolbar", "toggleToolbar"],
      ["zoomIn", "zoomIn"],
      ["zoomOut", "zoomOut"],
      ["toggleHighContrast", "toggleHighContrast"],
      ["toggleTextOnly", "toggleTextOnly"],
      ["toggleLargeCursor", "toggleLargeCursor"],
      ["toggleReadingGuide", "toggleReadingGuide"],
      ["toggleLargeTooltip", "toggleLargeTooltip"],
      ["toggleSingleRead", "toggleSingleRead"],
      ["toggleContinuousRead", "toggleContinuousRead"],
      ["stopSpeech", "stopSpeech"],
      ["reset", "reset"],
    ];

    for (const [hotkeyName, handlerName] of hotkeyMap) {
      const hotkeyValue = hotkeys[hotkeyName];
      const handler = handlers[handlerName];

      if (hotkeyValue && handler && matchesHotkey(e, hotkeyValue)) {
        e.preventDefault();
        handler();
        return;
      }
    }
  }

  /**
   * Enable keyboard shortcuts
   */
  function enable(): void {
    if (keydownHandler) return;

    keydownHandler = handleKeydown;
    document.addEventListener("keydown", keydownHandler);
  }

  /**
   * Disable keyboard shortcuts
   */
  function disable(): void {
    if (keydownHandler) {
      document.removeEventListener("keydown", keydownHandler);
      keydownHandler = null;
    }
  }

  // Auto setup on mount
  onMounted(() => {
    enable();
  });

  // Cleanup on unmount
  onUnmounted(() => {
    disable();
  });

  return {
    enable,
    disable,
  };
}
