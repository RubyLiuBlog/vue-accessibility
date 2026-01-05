import { ref, computed, onUnmounted, type Ref } from "vue";
import type { SpeechMode, SpeechConfig } from "../types";

export interface UseSpeechOptions {
  initialVolume?: number;
  initialRate?: number;
  config?: SpeechConfig;
  onSpeechToggle?: (mode: SpeechMode) => void;
}

/**
 * Composable for managing speech synthesis functionality
 */
export function useSpeech(options: UseSpeechOptions = {}) {
  const {
    initialVolume = 0.7,
    initialRate = 1,
    config = {},
    onSpeechToggle,
  } = options;

  const { lang = "zh-CN", pitch = 1, voiceIndex = -1 } = config;

  const speechMode: Ref<SpeechMode> = ref("none");
  const speechVolume: Ref<number> = ref(initialVolume);
  const speechRate: Ref<number> = ref(initialRate);
  const isReading: Ref<boolean> = ref(false);
  const isMuted = computed(() => speechVolume.value === 0);

  let synthesis: SpeechSynthesis | null = null;
  let voices: SpeechSynthesisVoice[] = [];

  /**
   * Initialize speech synthesis
   */
  function initSpeech(): void {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      console.warn("Speech synthesis is not supported in this browser");
      return;
    }

    synthesis = window.speechSynthesis;

    const loadVoices = () => {
      voices = synthesis!.getVoices();
    };

    loadVoices();
    if (synthesis.onvoiceschanged !== undefined) {
      synthesis.onvoiceschanged = loadVoices;
    }
  }

  /**
   * Get the preferred voice for speech
   */
  function getVoice(): SpeechSynthesisVoice | null {
    if (voiceIndex >= 0 && voiceIndex < voices.length) {
      const voice = voices[voiceIndex];
      return voice ?? null;
    }
    // Try to find a voice matching the language
    const langPrefix = lang?.split("-")[0] ?? "zh";
    const langVoice = voices.find((v) => v.lang.startsWith(langPrefix));
    return langVoice ?? voices[0] ?? null;
  }

  /**
   * Speak text
   */
  function speak(text: string, onEnd?: () => void): void {
    if (!synthesis || !text.trim()) return;

    stopSpeech();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.volume = speechVolume.value;
    utterance.rate = speechRate.value;
    utterance.pitch = pitch;

    const voice = getVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      isReading.value = true;
    };

    utterance.onend = () => {
      isReading.value = false;
      onEnd?.();
    };

    utterance.onerror = () => {
      isReading.value = false;
    };

    synthesis.speak(utterance);
  }

  /**
   * Stop current speech
   */
  function stopSpeech(): void {
    if (synthesis) {
      synthesis.cancel();
      isReading.value = false;
    }
  }

  /**
   * Set speech mode
   */
  function setSpeechMode(mode: SpeechMode): void {
    if (speechMode.value === mode) {
      speechMode.value = "none";
      stopSpeech();
    } else {
      speechMode.value = mode;
    }
    onSpeechToggle?.(speechMode.value);
  }

  /**
   * Toggle single read mode (point reading)
   */
  function toggleSingleRead(): void {
    setSpeechMode(speechMode.value === "single" ? "none" : "single");
  }

  /**
   * Toggle continuous read mode
   */
  function toggleContinuousRead(): void {
    setSpeechMode(speechMode.value === "continuous" ? "none" : "continuous");
  }

  /**
   * Set volume (0-1)
   */
  function setVolume(volume: number): void {
    speechVolume.value = Math.max(0, Math.min(1, volume));
  }

  /**
   * Set speech rate (0.5-2)
   */
  function setRate(rate: number): void {
    speechRate.value = Math.max(0.5, Math.min(2, rate));
  }

  /**
   * Toggle mute
   */
  function toggleMute(): void {
    if (speechVolume.value > 0) {
      speechVolume.value = 0;
    } else {
      speechVolume.value = initialVolume;
    }
  }

  /**
   * Handle element hover for speech
   */
  function handleHover(element: HTMLElement): void {
    if (speechMode.value === "none") return;

    const text = getElementText(element);
    if (!text) return;

    if (speechMode.value === "single") {
      speak(text);
    } else if (speechMode.value === "continuous") {
      speakContinuously(element);
    }
  }

  /**
   * Get readable text from element
   */
  function getElementText(element: HTMLElement): string {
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

    // Get alt text for images
    if (element.tagName === "IMG") {
      return (element as HTMLImageElement).alt || "";
    }

    // Get text content
    const text = element.textContent?.trim() || "";

    // Limit text length for single read
    if (speechMode.value === "single") {
      return text.slice(0, 200);
    }

    return text;
  }

  /**
   * Speak continuously from element
   */
  function speakContinuously(startElement: HTMLElement): void {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      null
    );

    // Find the starting node
    let foundStart = false;
    let node: Node | null = walker.nextNode();

    while (node) {
      if (
        node.parentElement === startElement ||
        startElement.contains(node.parentElement)
      ) {
        foundStart = true;
        break;
      }
      node = walker.nextNode();
    }

    if (!foundStart) return;

    // Collect text from this point
    const textParts: string[] = [];
    while (node) {
      const text = node.textContent?.trim();
      if (text) {
        textParts.push(text);
      }
      node = walker.nextNode();
      // Limit continuous read
      if (textParts.join(" ").length > 5000) break;
    }

    if (textParts.length > 0) {
      speak(textParts.join(" "));
    }
  }

  /**
   * Reset speech settings
   */
  function reset(): void {
    stopSpeech();
    speechMode.value = "none";
    speechVolume.value = initialVolume;
    speechRate.value = initialRate;
  }

  // Cleanup on unmount
  onUnmounted(() => {
    stopSpeech();
  });

  return {
    speechMode,
    speechVolume,
    speechRate,
    isReading,
    isMuted,
    initSpeech,
    speak,
    stopSpeech,
    setSpeechMode,
    toggleSingleRead,
    toggleContinuousRead,
    setVolume,
    setRate,
    toggleMute,
    handleHover,
    reset,
  };
}
