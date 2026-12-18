<script setup lang="ts">
import { Sparkle } from "@lucide/vue";
import { Separator } from "@/components/ui/separator";
import SplitText from "@/components/effects/SplitText.vue";

defineProps<{
  title: string;
  description?: string;
}>();
</script>

<template>
  <div
    class="mx-auto flex w-full max-w-xl min-w-0 flex-col items-center gap-[0.2rem] pt-6 pb-4 text-center"
  >
    <!-- 標題 -->
    <h1
      class="m-0 w-full text-center font-semibold tracking-[0.28em] leading-[1.3] text-[clamp(1.95rem,calc(3.4vw+2px),2.45rem)] text-tarot-title"
    >
      <SplitText
        :text="title"
        tag="span"
        class-name="inline-block"
        split-type="chars"
        effect="rise"
        :delay="60"
        :duration="0.8"
        trigger="load"
        stagger-from="start"
      />
    </h1>

    <!-- 描述 -->
    <p
      v-if="description"
      class="subtitle-fade mt-[0.35rem] mb-0 w-[min(28rem,calc(100vw-4.5rem))] max-w-full min-w-0 text-[calc(0.92rem+2px)] font-normal tracking-[0.06em] leading-[1.6] text-foreground text-balance"
    >
      {{ description }}
    </p>

    <!-- 裝飾分隔線 -->
    <div class="mt-4 flex w-full items-center gap-3" aria-hidden="true">
      <Separator class="h-px min-w-0 flex-1 bg-tarot-divider/70" />

      <span class="size-1 shrink-0 rounded-full bg-tarot-divider" />

      <Sparkle
        :size="22"
        :stroke-width="1.4"
        class="block shrink-0 text-tarot-highlight"
      />

      <span class="size-1 shrink-0 rounded-full bg-tarot-divider" />

      <Separator class="h-px min-w-0 flex-1 bg-tarot-divider/70" />
    </div>
  </div>
</template>

<style scoped>
.subtitle-fade {
  animation: subtitleFadeIn 0.8s ease-out 0.1s both;
}

@keyframes subtitleFadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .subtitle-fade {
    animation: none;
    opacity: 1;
  }
}
</style>
