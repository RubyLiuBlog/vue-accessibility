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
    <g
      transform="translate(2.200000, 9.800000)"
      :stroke="color || 'currentColor'"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <polyline
        points="-1.31363143e-17 7.75218236 4.14793931 7.75218236 6.8 -1.08996145e-14 11.8 16.4 15.8 3.4 19.8 11.9447527 24.0011628 7.75218236 30.2902786 7.75218236"
      />
      <polyline
        points="22.6549853 4.63745533 30.1631187 4.44498533 29.9706487 11.9531187"
        transform="translate(26.409052, 8.199052) rotate(45.000000) translate(-26.409052, -8.199052)"
      />
    </g>
  </svg>
</template>
