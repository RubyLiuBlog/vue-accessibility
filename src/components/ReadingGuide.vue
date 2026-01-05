<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  enabled: boolean;
  mouseX: number;
  mouseY: number;
  zIndex?: number;
}>();

const horizontalStyle = computed(() => ({
  top: `${props.mouseY}px`,
  left: 0,
  right: 0,
  zIndex: props.zIndex || 99998,
}));

const verticalStyle = computed(() => ({
  left: `${props.mouseX}px`,
  top: 0,
  bottom: 0,
  zIndex: props.zIndex || 99998,
}));
</script>

<template>
  <Teleport to="body">
    <template v-if="enabled">
      <div
        class="a11y-reading-guide a11y-reading-guide--horizontal"
        :style="horizontalStyle"
      />
      <div
        class="a11y-reading-guide a11y-reading-guide--vertical"
        :style="verticalStyle"
      />
    </template>
  </Teleport>
</template>

<style scoped>
.a11y-reading-guide {
  position: fixed;
  pointer-events: none;
  background-color: var(--a11y-guide-color, rgba(255, 0, 0, 0.5));
}

.a11y-reading-guide--horizontal {
  height: var(--a11y-guide-size, 2px);
  width: 100%;
}

.a11y-reading-guide--vertical {
  width: var(--a11y-guide-size, 2px);
  height: 100%;
}
</style>
