<script setup lang="ts">
import { computed } from "vue";
import cardBack from "@/assets/images/tarot/cardBack.png";
import cardFront from "@/assets/images/tarot/cardFront.png";
import TiltedCard from "@/components/effects/TiltedCard.vue";

import tarotCards from "@/data/tarotCards.json";
import type { TarotCard } from "@/types/tarot";

const props = defineProps<{
  cardId: number;
  isReversed?: boolean;
}>();

// 載入塔羅牌圖片
const tarotImages = import.meta.glob<string>(
  "/src/assets/images/tarot/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    import: "default",
  },
);

// 取得塔羅牌資料與圖片
function getTarotCardView(cardId: number, isReversed = false) {
  const card = tarotCards.find((item) => item.cardId === cardId);

  if (!card) {
    return {
      selectedCard: undefined,
      cardImage: undefined,
    };
  }

  const selectedCard: TarotCard = {
    ...card,
    isReversed,
  };

  const cardImage = card.cardUrl
    ? tarotImages[`/src/assets/images/tarot/${card.cardUrl}`]
    : undefined;

  return {
    selectedCard,
    cardImage,
  };
}

// 響應式更新
const tarotCardView = computed(() =>
  getTarotCardView(props.cardId, props.isReversed),
);
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <!-- 卡片互動效果 -->
    <TiltedCard
      :container-width="160"
      :container-height="267"
      :image-width="160"
      :image-height="267"
      :intro="false"
    >
      <div class="relative h-full w-full overflow-hidden">
        <!-- 牌背 -->
        <img
          v-if="!tarotCardView.selectedCard"
          :src="cardBack"
          alt="塔羅牌背面"
          class="absolute inset-0 h-full w-full object-fill"
          draggable="false"
        />

        <!-- 牌面 -->
        <template v-else>
          <!-- 正面底圖 -->
          <img
            :src="cardFront"
            alt=""
            class="absolute inset-0 h-full w-full object-fill"
            draggable="false"
          />

          <!-- 塔羅牌圖片 -->
          <img
            v-if="tarotCardView.cardImage"
            :src="tarotCardView.cardImage"
            :alt="tarotCardView.selectedCard.cardName"
            :class="{
              'rotate-180': tarotCardView.selectedCard.isReversed,
            }"
            class="absolute inset-0 h-full w-full scale-95 object-contain"
            draggable="false"
          />
        </template>
      </div>
    </TiltedCard>

    <!-- 卡片下方文字：固定預留高度 -->
    <p class="h-5 whitespace-nowrap text-sm font-medium">
      <template v-if="tarotCardView.selectedCard">
        {{ tarotCardView.selectedCard.cardName }}
        <span class="text-tarot-gold">
          {{ tarotCardView.selectedCard.isReversed ? "逆位" : "正位" }}
        </span>
      </template>
    </p>
  </div>
</template>
