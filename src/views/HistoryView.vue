<script setup lang="ts">
import PageHeaderBackground from "@/components/shared/PageHeaderBackground.vue";
import PageHeaderTitle from "@/components/shared/PageHeaderTitle.vue";
</script>

<template>
  <main class="mx-auto w-full max-w-5xl px-4">
    <PageHeaderBackground>
      <PageHeaderTitle
        title="抽牌紀錄"
        description="最近10次抽牌會留在這台裝置上"
      />
    </PageHeaderBackground>
  </main>
</template>
