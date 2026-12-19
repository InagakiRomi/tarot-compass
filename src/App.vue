<script setup lang="ts">
import { RouterView } from "vue-router";
import "vue-sonner/style.css";
import StarfieldBackground from "@/components/effects/StarfieldBackground.vue";
import Header from "@/components/layout/Header.vue";
import Toaster from "@/components/shared/Toaster.vue";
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
