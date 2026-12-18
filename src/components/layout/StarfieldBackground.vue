<script setup lang="ts">
import { Starfield } from "@/components/ui/starfield";
</script>

<template>
  <Starfield class="relative min-h-screen w-full">
    <slot />
  </Starfield>
</template>
