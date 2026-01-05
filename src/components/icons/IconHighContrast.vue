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
    <g transform="translate(3.000000, 3.000000)">
      <path
        d="M15,30 C19.1421,30 22.8921,28.32105 25.606575,25.606575 C28.32105,22.8921 30,19.1421 30,15 C30,10.8579 28.32105,7.1079 25.606575,4.393395 C22.8921,1.678935 19.1421,0 15,0 C10.8579,0 7.1079,1.678935 4.393395,4.393395 C1.678935,7.1079 0,10.8579 0,15 C0,19.1421 1.678935,22.8921 4.393395,25.606575 C7.1079,28.32105 10.8579,30 15,30 Z"
        :stroke="color || 'currentColor'"
        stroke-width="4"
        stroke-linejoin="round"
      />
      <path
        d="M15,0 C10.8579,0 7.1079,1.678935 4.393395,4.393395 C1.678935,7.1079 0,10.8579 0,15 C0,19.1421 1.678935,22.8921 4.393395,25.606575 C7.1079,28.32105 10.8579,30 15,30"
        :fill="color || 'currentColor'"
      />
    </g>
  </svg>
</template>
