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
    <path
      d="M17,2 C25.2842353,2 32,8.71576471 32,17 C32,25.2842353 25.2842353,32 17,32 C8.71576471,32 2,25.2842353 2,17 C2,8.71576471 8.71576471,2 17,2 Z M23,15 L11,15 C9.8954305,15 9,15.8954305 9,17 C9,18.1045695 9.8954305,19 11,19 L23,19 C24.1045695,19 25,18.1045695 25,17 C25,15.8954305 24.1045695,15 23,15 Z"
      :fill="color || 'currentColor'"
    />
    <line
      x1="26.7989413"
      y1="26.7989604"
      x2="34"
      y2="34"
      :stroke="color || 'currentColor'"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
