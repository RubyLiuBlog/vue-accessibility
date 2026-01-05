<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  visible?: boolean;
  zIndex?: number;
}>();

const emit = defineEmits<{
  click: [];
}>();

const style = computed(() => ({
  zIndex: props.zIndex || 99999,
}));
</script>

<template>
  <button
    class="a11y-trigger"
    :class="{ 'a11y-trigger--active': visible }"
    :style="style"
    type="button"
    aria-label="无障碍工具"
    @click="emit('click')"
  >
    <span class="a11y-trigger__icon">♿</span>
    <span class="a11y-trigger__text">无障碍</span>
  </button>
</template>

<style scoped>
.a11y-trigger {
  position: fixed;
  top: var(--a11y-trigger-top, 10px);
  right: var(--a11y-trigger-right, 10px);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: var(--a11y-trigger-padding, 8px 16px);
  background-color: var(--a11y-primary-color, #1677ff);
  color: var(--a11y-trigger-text-color, #ffffff);
  border: none;
  border-radius: var(--a11y-trigger-radius, 20px);
  font-size: var(--a11y-trigger-font-size, 14px);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--a11y-trigger-shadow, 0 2px 8px rgba(0, 0, 0, 0.15));
}

.a11y-trigger:hover {
  background-color: var(--a11y-primary-hover-color, #4096ff);
  transform: scale(1.05);
}

.a11y-trigger:focus {
  outline: 2px solid var(--a11y-focus-color, #4096ff);
  outline-offset: 2px;
}

.a11y-trigger--active {
  background-color: var(--a11y-active-color, #ff4d4f);
}

.a11y-trigger__icon {
  font-size: 1.2em;
}

.a11y-trigger__text {
  white-space: nowrap;
}

/* Mobile styles */
@media (max-width: 768px) {
  .a11y-trigger {
    top: auto;
    bottom: var(--a11y-trigger-bottom-mobile, 20px);
    right: var(--a11y-trigger-right-mobile, 20px);
  }
}
</style>
