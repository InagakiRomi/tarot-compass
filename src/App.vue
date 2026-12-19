<script setup lang="ts">
import { RouterView } from "vue-router";
import { Toaster } from "@/components/ui/sonner";
import "vue-sonner/style.css";
import StarfieldBackground from "@/components/effects/StarfieldBackground.vue";
import Header from "@/components/layout/Header.vue";
</script>

<template>
  <div>
    <Header />
    <main>
      <StarfieldBackground>
        <RouterView />
        <Toaster />
      </StarfieldBackground>
    </main>
  </div>
</template>

<style scoped></style>
