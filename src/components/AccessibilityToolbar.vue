<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import type { PluginOptions } from "../types";
import { useAccessibility } from "../composables/useAccessibility";
import {
  IconHome,
  IconZoomIn,
  IconZoomOut,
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
} from "./icons";
import AccessibilityTrigger from "./AccessibilityTrigger.vue";
import ReadingGuide from "./ReadingGuide.vue";
import LargeTooltip from "./LargeTooltip.vue";

const props = withDefaults(
  defineProps<{
    options?: PluginOptions;
    teleportTo?: string;
  }>(),
  {
    teleportTo: "body",
  }
);

const a11y = useAccessibility(props.options);

// Initialize on mount
onMounted(() => {
  a11y.init();
});

// Local state for sliders
const showVolumeSlider = ref(false);
const showRateSlider = ref(false);
const localVolume = ref(a11y.speechVolume.value * 100);
const localRate = ref(a11y.speechRate.value * 100);

// Sync local values with a11y state
watch(
  () => a11y.speechVolume.value,
  (v) => {
    localVolume.value = v * 100;
  }
);

watch(
  () => a11y.speechRate.value,
  (r) => {
    localRate.value = r * 100;
  }
);

// Handlers
function handleVolumeChange(e: Event) {
  const value = (e.target as HTMLInputElement).valueAsNumber;
  localVolume.value = value;
  a11y.setVolume(value / 100);
}

function handleRateChange(e: Event) {
  const value = (e.target as HTMLInputElement).valueAsNumber;
  localRate.value = value;
  a11y.setRate(0.5 + (value / 100) * 1.5); // Map 0-100 to 0.5-2.0
}

function toggleVolumeSlider() {
  showVolumeSlider.value = !showVolumeSlider.value;
  showRateSlider.value = false;
}

function toggleRateSlider() {
  showRateSlider.value = !showRateSlider.value;
  showVolumeSlider.value = false;
}

// Computed styles
const zIndex = computed(() => props.options?.zIndex || 99999);
const toolbarStyle = computed(() => ({
  zIndex: zIndex.value,
}));
</script>

<template>
  <Teleport :to="teleportTo">
    <!-- Trigger Button -->
    <AccessibilityTrigger
      :visible="a11y.toolbarVisible.value"
      :z-index="zIndex"
      @click="a11y.toggleToolbar()"
    />

    <!-- Main Toolbar -->
    <Transition name="a11y-toolbar-slide">
      <div
        v-if="a11y.toolbarVisible.value"
        id="a11y-toolbar"
        class="a11y-toolbar"
        :style="toolbarStyle"
        role="toolbar"
        aria-label="无障碍工具栏"
      >
        <div class="a11y-toolbar__list">
          <!-- Home -->
          <button
            class="a11y-toolbar__item"
            type="button"
            title="返回首页"
            @click="a11y.goHome()"
          >
            <span class="a11y-toolbar__item-title">首页</span>
            <div class="a11y-toolbar__item-icon">
              <IconHome :size="24" />
            </div>
          </button>

          <!-- Zoom In -->
          <button
            class="a11y-toolbar__item"
            type="button"
            title="放大页面"
            :disabled="!a11y.canZoomIn.value"
            @click="a11y.zoomIn()"
          >
            <span class="a11y-toolbar__item-title">放大</span>
            <div class="a11y-toolbar__item-icon">
              <IconZoomIn :size="24" />
            </div>
          </button>

          <!-- Zoom Out -->
          <button
            class="a11y-toolbar__item"
            type="button"
            title="缩小页面"
            :disabled="!a11y.canZoomOut.value"
            @click="a11y.zoomOut()"
          >
            <span class="a11y-toolbar__item-title">缩小</span>
            <div class="a11y-toolbar__item-icon">
              <IconZoomOut :size="24" />
            </div>
          </button>

          <!-- High Contrast -->
          <button
            class="a11y-toolbar__item"
            :class="{
              'a11y-toolbar__item--active': a11y.highContrastEnabled.value,
            }"
            type="button"
            title="高对比度模式"
            @click="a11y.toggleHighContrast()"
          >
            <span class="a11y-toolbar__item-title">对比色</span>
            <div class="a11y-toolbar__item-icon">
              <IconHighContrast :size="24" />
            </div>
          </button>

          <!-- Large Cursor -->
          <button
            class="a11y-toolbar__item"
            :class="{
              'a11y-toolbar__item--active': a11y.largeCursorEnabled.value,
            }"
            type="button"
            title="大鼠标"
            @click="a11y.toggleLargeCursor()"
          >
            <span class="a11y-toolbar__item-title">大鼠标</span>
            <div class="a11y-toolbar__item-icon">
              <IconLargeCursor :size="24" />
            </div>
          </button>

          <!-- Reading Guide -->
          <button
            class="a11y-toolbar__item"
            :class="{
              'a11y-toolbar__item--active': a11y.readingGuideEnabled.value,
            }"
            type="button"
            title="阅读辅助线"
            @click="a11y.toggleReadingGuide()"
          >
            <span class="a11y-toolbar__item-title">辅助线</span>
            <div class="a11y-toolbar__item-icon">
              <IconReadingGuide :size="24" />
            </div>
          </button>

          <!-- Text Only -->
          <button
            class="a11y-toolbar__item"
            :class="{
              'a11y-toolbar__item--active': a11y.textOnlyEnabled.value,
            }"
            type="button"
            title="纯文本模式"
            @click="a11y.toggleTextOnly()"
          >
            <span class="a11y-toolbar__item-title">纯文本</span>
            <div class="a11y-toolbar__item-icon">
              <IconTextOnly :size="24" />
            </div>
          </button>

          <!-- Large Tooltip -->
          <button
            class="a11y-toolbar__item"
            :class="{
              'a11y-toolbar__item--active': a11y.largeTooltipEnabled.value,
            }"
            type="button"
            title="大字幕"
            @click="a11y.toggleLargeTooltip()"
          >
            <span class="a11y-toolbar__item-title">大字幕</span>
            <div class="a11y-toolbar__item-icon">
              <IconLargeTooltip :size="24" />
            </div>
          </button>

          <!-- Volume -->
          <div class="a11y-toolbar__item-wrapper">
            <button
              class="a11y-toolbar__item"
              type="button"
              title="音量调节"
              @click="toggleVolumeSlider"
            >
              <span class="a11y-toolbar__item-title">音量</span>
              <div class="a11y-toolbar__item-icon">
                <IconMute v-if="a11y.isMuted.value" :size="24" />
                <IconVolume v-else :size="24" />
              </div>
            </button>
            <Transition name="a11y-slider-fade">
              <div v-if="showVolumeSlider" class="a11y-toolbar__slider">
                <input
                  type="range"
                  min="0"
                  max="100"
                  :value="localVolume"
                  aria-label="音量"
                  @input="handleVolumeChange"
                />
                <span class="a11y-toolbar__slider-value"
                  >{{ Math.round(localVolume) }}%</span
                >
              </div>
            </Transition>
          </div>

          <!-- Point Reading (Single) -->
          <button
            class="a11y-toolbar__item"
            :class="{
              'a11y-toolbar__item--active': a11y.speechMode.value === 'single',
            }"
            type="button"
            title="指读模式"
            @click="a11y.toggleSingleRead()"
          >
            <span class="a11y-toolbar__item-title">指读</span>
            <div class="a11y-toolbar__item-icon">
              <IconPointReading :size="24" />
            </div>
          </button>

          <!-- Continuous Reading -->
          <button
            class="a11y-toolbar__item"
            :class="{
              'a11y-toolbar__item--active':
                a11y.speechMode.value === 'continuous',
            }"
            type="button"
            title="连读模式"
            @click="a11y.toggleContinuousRead()"
          >
            <span class="a11y-toolbar__item-title">连读</span>
            <div class="a11y-toolbar__item-icon">
              <IconContinuousReading :size="24" />
            </div>
          </button>

          <!-- Speech Rate -->
          <div class="a11y-toolbar__item-wrapper">
            <button
              class="a11y-toolbar__item"
              type="button"
              title="语速调节"
              @click="toggleRateSlider"
            >
              <span class="a11y-toolbar__item-title">语速</span>
              <div class="a11y-toolbar__item-icon">
                <IconSpeechRate :size="24" />
              </div>
            </button>
            <Transition name="a11y-slider-fade">
              <div v-if="showRateSlider" class="a11y-toolbar__slider">
                <input
                  type="range"
                  min="0"
                  max="100"
                  :value="localRate"
                  aria-label="语速"
                  @input="handleRateChange"
                />
                <span class="a11y-toolbar__slider-value"
                  >{{ (0.5 + (localRate / 100) * 1.5).toFixed(1) }}x</span
                >
              </div>
            </Transition>
          </div>

          <!-- Reset -->
          <button
            class="a11y-toolbar__item"
            type="button"
            title="重置所有设置"
            @click="a11y.reset()"
          >
            <span class="a11y-toolbar__item-title">重置</span>
            <div class="a11y-toolbar__item-icon">
              <IconReset :size="24" />
            </div>
          </button>

          <!-- Help -->
          <button
            v-if="props.options?.helpPath"
            class="a11y-toolbar__item"
            type="button"
            title="使用说明"
            @click="a11y.openHelp()"
          >
            <span class="a11y-toolbar__item-title">说明</span>
            <div class="a11y-toolbar__item-icon">
              <IconHelp :size="24" />
            </div>
          </button>

          <!-- Close -->
          <button
            class="a11y-toolbar__item a11y-toolbar__item--close"
            type="button"
            title="关闭工具栏"
            @click="a11y.hideToolbar()"
          >
            <span class="a11y-toolbar__item-title">关闭</span>
            <div class="a11y-toolbar__item-icon">
              <IconClose :size="24" />
            </div>
          </button>
        </div>
      </div>
    </Transition>

    <!-- Reading Guide Lines -->
    <ReadingGuide
      :enabled="a11y.readingGuideEnabled.value"
      :mouse-x="a11y.readingGuideX.value"
      :mouse-y="a11y.readingGuideY.value"
      :z-index="zIndex - 1"
    />

    <!-- Large Tooltip -->
    <LargeTooltip
      :visible="a11y.tooltipVisible.value"
      :content="a11y.tooltipContent.value"
      :x="a11y.tooltipX.value"
      :y="a11y.tooltipY.value"
      :z-index="zIndex + 1"
    />
  </Teleport>
</template>

<style scoped>
.a11y-toolbar {
  position: fixed;
  top: var(--a11y-toolbar-top, 60px);
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--a11y-toolbar-bg, #1677ff);
  border-radius: var(--a11y-toolbar-radius, 12px);
  padding: var(--a11y-toolbar-padding, 12px 16px);
  box-shadow: var(--a11y-toolbar-shadow, 0 4px 20px rgba(0, 0, 0, 0.2));
}

.a11y-toolbar__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--a11y-toolbar-gap, 8px);
  justify-content: center;
  align-items: flex-start;
}

.a11y-toolbar__item-wrapper {
  position: relative;
}

.a11y-toolbar__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: var(--a11y-item-padding, 8px 12px);
  background-color: var(--a11y-item-bg, rgba(255, 255, 255, 0.1));
  border: none;
  border-radius: var(--a11y-item-radius, 8px);
  color: var(--a11y-item-color, #ffffff);
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: var(--a11y-item-min-width, 60px);
}

.a11y-toolbar__item:hover {
  background-color: var(--a11y-item-hover-bg, rgba(255, 255, 255, 0.2));
}

.a11y-toolbar__item:focus {
  outline: 2px solid var(--a11y-focus-color, #ffffff);
  outline-offset: 2px;
}

.a11y-toolbar__item:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.a11y-toolbar__item--active {
  background-color: var(--a11y-active-color, #ff4d4f) !important;
}

.a11y-toolbar__item--close {
  background-color: var(--a11y-close-bg, rgba(255, 77, 79, 0.8));
}

.a11y-toolbar__item--close:hover {
  background-color: var(--a11y-close-hover-bg, #ff4d4f);
}

.a11y-toolbar__item-title {
  font-size: var(--a11y-item-title-size, 12px);
  white-space: nowrap;
}

.a11y-toolbar__item-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--a11y-icon-size, 32px);
  height: var(--a11y-icon-size, 32px);
}

.a11y-toolbar__slider {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 8px;
  padding: 12px 16px;
  background-color: var(--a11y-slider-bg, #ffffff);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 1;
}

.a11y-toolbar__slider input[type="range"] {
  width: 120px;
  cursor: pointer;
}

.a11y-toolbar__slider-value {
  font-size: 12px;
  color: var(--a11y-slider-value-color, #333333);
  font-weight: 500;
}

/* Animations */
.a11y-toolbar-slide-enter-active,
.a11y-toolbar-slide-leave-active {
  transition: all 0.3s ease;
}

.a11y-toolbar-slide-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}

.a11y-toolbar-slide-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}

.a11y-slider-fade-enter-active,
.a11y-slider-fade-leave-active {
  transition: all 0.2s ease;
}

.a11y-slider-fade-enter-from,
.a11y-slider-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-10px);
}

/* Mobile styles */
@media (max-width: 768px) {
  .a11y-toolbar {
    top: auto;
    bottom: var(--a11y-toolbar-bottom-mobile, 80px);
    left: var(--a11y-toolbar-left-mobile, 10px);
    right: var(--a11y-toolbar-right-mobile, 10px);
    transform: none;
    max-width: calc(100% - 20px);
  }

  .a11y-toolbar__list {
    gap: 6px;
  }

  .a11y-toolbar__item {
    min-width: 50px;
    padding: 6px 8px;
  }

  .a11y-toolbar__item-title {
    font-size: 10px;
  }

  .a11y-toolbar__item-icon {
    width: 24px;
    height: 24px;
  }
}
</style>
