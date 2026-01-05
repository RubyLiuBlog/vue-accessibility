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
        x1="4.5"
        y1="4.94262295"
        x2="31.5"
        y2="4.94262295"
        :stroke="color || 'currentColor'"
        stroke-width="4"
      />
      <g
        transform="translate(18.550000, 22.557446) rotate(-45.000000) translate(-18.550000, -22.557446) translate(4.032866, 7.417431)"
        :stroke="color || 'currentColor'"
        stroke-width="4"
      >
        <line
          x1="4.16711731"
          y1="5.5825861"
          x2="24.8671508"
          y2="25.9432083"
          transform="translate(14.517134, 15.762897) rotate(-315.000000) translate(-14.517134, -15.762897)"
        />
        <polyline
          points="23.0671341 3.58256935 5.96713406 3.58256935 5.96713406 20.4023076"
          transform="translate(14.517134, 11.992438) rotate(-315.000000) translate(-14.517134, -11.992438)"
        />
      </g>
    </g>
  </svg>
</template>
