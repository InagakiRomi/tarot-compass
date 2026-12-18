<script setup lang="ts">
import { RouterView } from "vue-router";
import StarfieldBackground from "@/components/effects/StarfieldBackground.vue";
import Header from "@/components/layout/Header.vue";
</script>

<template>
  <div>
    <Header />
    <main>
      <StarfieldBackground>
        <RouterView />
      </StarfieldBackground>
    </main>
  </div>
</template>

<style scoped></style>
