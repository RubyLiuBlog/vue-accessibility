<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  visible: boolean;
  content: string;
  x: number;
  y: number;
  zIndex?: number;
}>();

const style = computed(() => ({
  left: `${props.x}px`,
  top: `${props.y}px`,
  zIndex: props.zIndex || 99999,
}));
</script>

<template>
  <Teleport to="body">
    <Transition name="a11y-tooltip-fade">
      <div
        v-if="visible && content"
        class="a11y-large-tooltip"
        :style="style"
        role="tooltip"
        aria-live="polite"
      >
        <div class="a11y-large-tooltip__content">
          {{ content }}
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.a11y-large-tooltip {
  position: fixed;
  max-width: var(--a11y-tooltip-max-width, 400px);
  padding: var(--a11y-tooltip-padding, 16px 20px);
  background-color: var(--a11y-tooltip-bg, #000000);
  color: var(--a11y-tooltip-color, #ffffff);
  font-size: var(--a11y-tooltip-font-size, 24px);
  line-height: 1.4;
  border-radius: var(--a11y-tooltip-radius, 8px);
  box-shadow: var(--a11y-tooltip-shadow, 0 4px 20px rgba(0, 0, 0, 0.3));
  pointer-events: none;
  word-wrap: break-word;
}

.a11y-large-tooltip__content {
  max-height: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.a11y-tooltip-fade-enter-active,
.a11y-tooltip-fade-leave-active {
  transition: opacity 0.2s ease;
}

.a11y-tooltip-fade-enter-from,
.a11y-tooltip-fade-leave-to {
  opacity: 0;
}
</style>
