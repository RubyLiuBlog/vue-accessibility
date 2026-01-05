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
      <path
        d="M27.8994778,27.8994778 C25.3660222,30.4330111 21.8660222,32 18,32 C10.2680333,32 4,25.7319667 4,18 C4,10.2680333 10.2680333,4 18,4 C21.8660222,4 25.3660222,5.56700444 27.8994778,8.10052222 C29.1890333,9.39007778 32,12.5555556 32,12.5555556"
        :stroke="color || 'currentColor'"
        stroke-width="4"
      />
      <polyline
        points="32 5.55555556 32 12.5555556 25 12.5555556"
        :stroke="color || 'currentColor'"
        stroke-width="4"
      />
    </g>
  </svg>
</template>
