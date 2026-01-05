<script setup lang="ts">
defineProps<{
  size?: number;
  color?: string;
}>();
</script>

<template>
  <svg
    :width="size || 36"
    :height="size || 36"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g stroke-linecap="round" stroke-linejoin="round">
      <line
        x1="18"
        y1="2.5"
        x2="18"
        y2="14.5"
        :stroke="color || 'currentColor'"
        stroke-width="4"
      />
      <line
        x1="18"
        y1="22.5"
        x2="18"
        y2="34.5"
        :stroke="color || 'currentColor'"
        stroke-width="4"
      />
      <line
        x1="22"
        y1="18"
        x2="34"
        y2="18"
        :stroke="color || 'currentColor'"
        stroke-width="4"
      />
      <line
        x1="2"
        y1="18"
        x2="14"
        y2="18"
        :stroke="color || 'currentColor'"
        stroke-width="4"
      />
    </g>
  </svg>
</template>
