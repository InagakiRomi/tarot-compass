<script setup lang="ts">
import { ref } from "vue";
import { toast } from "vue-sonner";
import { useTarotStorage } from "@/composables/useTarotStorage";

import PageHeaderBackground from "@/components/shared/PageHeaderBackground.vue";
import PageHeaderTitle from "@/components/shared/PageHeaderTitle.vue";
import NumberInput from "@/components/shared/NumberInput.vue";
import TarotCard from "@/components/tarot/TarotCard.vue";
import BaseButton from "@/components/shared/button/BaseButton.vue";
import DrawButton from "@/components/shared/button/DrawButton.vue";
import CopyButton from "@/components/shared/button/CopyButton.vue";
import tarotCards from "@/data/tarotCards.json";

const { saveDraw } = useTarotStorage();

// 抽牌數量
const minDrawCount = 1;
const maxDrawCount = ref(78);
const drawCount = ref(5);

/** 建立空白卡牌 */
const createEmptyCards = (count = 5) =>
  Array.from({ length: count }, () => ({
    cardId: -999,
    isReversed: false,
  }));

/** 初始預設5張空白卡牌 */
const drawnCards = ref(createEmptyCards());

/** 切換牌組 */
const handleDeckChange = (count: number) => {
  maxDrawCount.value = count;
  drawCount.value = 5;
  drawnCards.value = createEmptyCards();

  toast.success(count === 78 ? "已選擇全部78張牌" : "已選擇大阿爾卡納22張牌");
};

/** 抽牌 */
const handleDraw = () => {
  const range = maxDrawCount.value;
  const count = drawCount.value;

  // 檢查抽牌範圍
  if (!Number.isInteger(count) || count < minDrawCount || count > range) {
    toast.error(`請輸入${minDrawCount}～${range}之間的數字範圍`);
    return;
  }

  // 建立ID清單
  const cardIds = Array.from({ length: range }, (_, index) => index);

  // 隨機洗牌從第一個牌拿取
  const selectedCardIds = shuffle([...cardIds]).slice(0, count);

  // 取出指定數量的ID，保留隨機順序
  drawnCards.value = selectedCardIds.map((cardId) => ({
    cardId,
    isReversed: Math.random() < 0.5,
  }));

  // 儲存抽牌紀錄
  saveDraw(getCardTexts(drawnCards.value), count);
};

/** 將塔羅牌轉換為文字陣列 */
function getCardTexts(
  cards: { cardId: number; isReversed: boolean }[],
): string[] {
  return cards
    .filter((card) => card.cardId !== -999)
    .map((card) => {
      const selectedCard = tarotCards.find(
        (item) => item.cardId === card.cardId,
      );

      const cardName = selectedCard?.cardName ?? "未知卡牌";
      const position = card.isReversed ? "逆位" : "正位";

      return `${cardName} ${position}`;
    });
}

/** Fisher-Yates Shuffle */
function shuffle(array: number[]): number[] {
  let m = array.length,
    t: number,
    i: number;

  while (m) {
    i = Math.floor(Math.random() * m--);

    t = array[m]!;
    array[m] = array[i]!;
    array[i] = t;
  }

  return array;
}
</script>

<template>
  <main class="mx-auto w-full max-w-5xl px-4">
    <PageHeaderBackground>
      <PageHeaderTitle
        title="塔羅羅盤"
        description="在心中默念你想知道的事，準備好後按下抽牌"
      />

      <!-- 功能按鈕列 -->
      <div class="flex w-full items-center justify-between gap-4 px-4">
        <!-- 左側：牌組選擇 -->
        <div class="flex items-center gap-3">
          <BaseButton
            variant="gold"
            size="md"
            :glow="maxDrawCount === 78"
            @click="handleDeckChange(78)"
          >
            全部·78
          </BaseButton>

          <BaseButton
            variant="gold"
            size="md"
            :glow="maxDrawCount === 22"
            @click="handleDeckChange(22)"
          >
            僅大阿爾卡納·22
          </BaseButton>
        </div>

        <!-- 右側：複製結果 -->
        <CopyButton :cards="getCardTexts(drawnCards)" />
      </div>

      <div class="flex flex-col items-center gap-6 py-6">
        <!-- 塔羅牌顯示區 -->
        <div class="flex flex-wrap justify-center gap-4">
          <TarotCard
            v-for="(card, index) in drawnCards"
            :key="`${card.cardId}-${index}`"
            :card-id="card.cardId"
            :is-reversed="card.isReversed"
          />
        </div>

        <!-- 抽牌操作 -->
        <div class="flex w-full max-w-lg items-end justify-center gap-24">
          <NumberInput
            v-model="drawCount"
            label="抽牌數量"
            :min="minDrawCount"
            :max="maxDrawCount"
            input-class="h-14 w-44 sm:w-68"
          />

          <DrawButton
            button-class="h-14 w-32 shrink-0 sm:w-40"
            @click="handleDraw()"
          />
        </div>
      </div>
    </PageHeaderBackground>
  </main>
</template>
