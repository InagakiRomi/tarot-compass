<script setup lang="ts">
import PageHeaderBackground from "@/components/shared/PageHeaderBackground.vue";
import PageHeaderTitle from "@/components/shared/PageHeaderTitle.vue";
import TarotCard from "@/components/tarot/TarotCard.vue";
</script>

<template>
  <main class="mx-auto w-full max-w-5xl px-4">
    <PageHeaderBackground>
      <PageHeaderTitle
        title="塔羅羅盤"
        description="在心中默念你想知道的事，準備好後按下抽牌"
      />

      <div class="flex min-h-screen items-center justify-center">
        <TarotCard :card-id="10" />
      </div>
    </PageHeaderBackground>
  </main>
</template>
