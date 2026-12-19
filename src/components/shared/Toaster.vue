<script setup lang="ts">
import { Toaster } from "@/components/ui/sonner";
import "vue-sonner/style.css";
</script>

<template>
  <Toaster
    theme="dark"
    position="bottom-right"
    :toast-options="{
      class:
        '[font-family:var(--font-sans)]! text-base! [&_[data-title]]:text-[color:var(--tarot-gold)]! [&_[data-title]]:text-base!',
      descriptionClass:
        'text-[color:var(--foreground)]! text-base! opacity-100',
    }"
  />
</template>
