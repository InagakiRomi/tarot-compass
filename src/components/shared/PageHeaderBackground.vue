<script setup lang="ts">
import { Card } from "@/components/ui/card";
</script>

<template>
  <header class="mt-4 w-full">
    <Card
      class="w-full rounded-[2rem] border-0 bg-background/70 p-0 shadow-none"
    >
      <slot />
    </Card>
  </header>
</template>
