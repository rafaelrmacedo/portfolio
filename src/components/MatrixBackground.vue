<template>
  <canvas 
    ref="matrixCanvas" 
    class="fixed top-0 left-0 w-screen h-screen z-0 pointer-events-none transition-opacity duration-500"
    :class="isActive ? 'opacity-35' : 'opacity-0'"
    aria-hidden="true"
  ></canvas>
</template>

<script setup>
import { ref } from 'vue';
import { useMatrix } from '../composables/useMatrix';

const props = defineProps({
  isActive: {
    type: Boolean,
    default: false
  }
});

const matrixCanvas = ref(null);

useMatrix(matrixCanvas, props);
</script>
