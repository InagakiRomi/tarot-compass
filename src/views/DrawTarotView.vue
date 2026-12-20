<script setup lang="ts">
import { ref, nextTick, onBeforeUnmount } from "vue";
import { toast } from "vue-sonner";

import { useTarotStorage } from "@/composables/useTarotStorage";
import { useTarotAnimation } from "@/composables/useTarotAnimation";
import { Switch } from "@/components/ui/switch";

import PageHeaderBackground from "@/components/shared/PageHeaderBackground.vue";
import PageHeaderTitle from "@/components/shared/PageHeaderTitle.vue";
import NumberInput from "@/components/shared/NumberInput.vue";
import TarotCard from "@/components/tarot/TarotCard.vue";
import BaseButton from "@/components/shared/button/BaseButton.vue";
import DrawButton from "@/components/shared/button/DrawButton.vue";
import CopyButton from "@/components/shared/button/CopyButton.vue";
import tarotCards from "@/data/tarotCards.json";

interface DrawnCard {
  cardId: number;
  isReversed: boolean;
}

const { saveDraw } = useTarotStorage();
const { tarotDeck, playDrawAnimation } = useTarotAnimation();

// 抽牌數量
const minDrawCount = 1;
const maxDrawCount = ref(78);
const drawCount = ref(5);

// 動畫狀態
const mobileMaxAnimationCount = 12;
const cardArea = ref<HTMLElement | null>(null);
const isAnimationEnabled = ref(true);
const isDrawing = ref(false);
const animationCards = ref<DrawnCard[]>([]);

let isUnmounted = false;

/** 建立空白卡牌 */
const createEmptyCards = (count = 5): DrawnCard[] =>
  Array.from({ length: count }, () => ({
    cardId: -999,
    isReversed: false,
  }));

/** 初始預設5張空白卡牌 */
const drawnCards = ref(createEmptyCards());

/** 切換牌組 */
const handleDeckChange = (count: number) => {
  if (isDrawing.value) return;

  maxDrawCount.value = count;
  drawCount.value = 5;
  drawnCards.value = createEmptyCards();

  toast.success(count === 78 ? "已選擇全部78張牌" : "已選擇大阿爾卡納22張牌");
};

/** 切換抽牌動畫 */
function handleAnimationChange(enabled: boolean) {
  isAnimationEnabled.value = enabled;
  toast.success(enabled ? "動畫已開啟" : "動畫已關閉");
}

/** 抽牌 */
const handleDraw = async () => {
  if (isDrawing.value) return;

  const range = maxDrawCount.value;
  const count = drawCount.value;

  // 檢查抽牌範圍
  if (!Number.isInteger(count) || count < minDrawCount || count > range) {
    toast.error(`請輸入${minDrawCount}～${range}之間的數字範圍`);
    return;
  }

  // 建立ID清單
  const cardIds = Array.from({ length: range }, (_, index) => index);

  // 隨機洗牌並取出指定數量
  const selectedCardIds = shuffle([...cardIds]).slice(0, count);

  // 建立抽牌結果
  const selectedCards = selectedCardIds.map((cardId) => ({
    cardId,
    isReversed: Math.random() < 0.5,
  }));

  const shouldAnimate = isAnimationEnabled.value;

  try {
    // 開啟動畫時才播放
    if (shouldAnimate) {
      isDrawing.value = true;
      // 手機及平板最多播放12張牌的動畫，電腦播放全部
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      animationCards.value = isDesktop
        ? selectedCards
        : selectedCards.slice(0, mobileMaxAnimationCount);

      // 等待 DOM 更新
      await nextTick();

      // 所有裝置自動捲動至卡牌區域
      scrollToCardArea();

      // 播放洗牌、發牌及翻牌動畫
      await playDrawAnimation();
    }
  } catch (error) {
    console.error("抽牌動畫執行失敗", error);

    if (!isUnmounted) {
      toast.error("動畫播放失敗，仍會顯示抽牌結果");
    }
  } finally {
    if (!isUnmounted) {
      // 顯示抽牌結果
      drawnCards.value = selectedCards;

      // 結束動畫
      animationCards.value = [];
      isDrawing.value = false;

      // 儲存抽牌紀錄
      saveDraw(getCardTexts(selectedCards), count);

      // 關閉動畫時，直接捲動至抽牌結果
      if (!shouldAnimate) {
        await nextTick();
        if (!isUnmounted) scrollToCardArea();
      }
    }
  }
};

/** 自動捲動至卡牌區域 */
function scrollToCardArea() {
  cardArea.value?.scrollIntoView({
    behavior: "instant",
    block: "start",
  });
}

/** 將塔羅牌轉換為文字陣列 */
function getCardTexts(cards: DrawnCard[]): string[] {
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

/** 離開頁面後不再更新抽牌結果 */
onBeforeUnmount(() => {
  isUnmounted = true;
});
</script>

<template>
  <main class="mx-auto w-full max-w-5xl px-4">
    <PageHeaderBackground>
      <PageHeaderTitle
        title="塔羅羅盤"
        description="在心中默念你想知道的事，準備好後按下抽牌"
      />

      <!-- 功能按鈕列 -->
      <div
        class="flex w-full flex-col items-center justify-between gap-4 px-4 md:flex-row"
        :inert="isDrawing"
      >
        <!-- 左側：牌組選擇 -->
        <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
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

        <!-- 右側：動畫開關與複製結果 -->
        <div class="flex flex-wrap items-center justify-center gap-4">
          <div class="flex items-center gap-2">
            <Switch
              id="animation-switch"
              :model-value="isAnimationEnabled"
              :disabled="isDrawing"
              @update:model-value="handleAnimationChange"
            />
            <label for="animation-switch" class="cursor-pointer text-sm">
              抽牌動畫
            </label>
          </div>

          <CopyButton :cards="getCardTexts(drawnCards)" />
        </div>
      </div>

      <div class="flex flex-col items-center gap-6 py-6">
        <!-- 卡牌區域：動畫與抽牌結果共用捲動位置 -->
        <div ref="cardArea" class="w-full">
          <!-- 塔羅牌動畫顯示區 -->
          <div
            v-if="isDrawing"
            id="tarot-animation-deck"
            ref="tarotDeck"
            class="pointer-events-none flex w-full flex-wrap justify-center gap-4"
          >
            <div
              v-for="(card, index) in animationCards"
              :key="index"
              class="card relative"
            >
              <div class="content relative">
                <!-- 牌背 -->
                <div class="front">
                  <TarotCard :card-id="-999" :is-reversed="false" />
                </div>

                <!-- 牌面 -->
                <div class="back">
                  <TarotCard
                    :card-id="card.cardId"
                    :is-reversed="card.isReversed"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- 一般塔羅牌顯示區 -->
          <div v-else class="flex flex-wrap justify-center gap-4">
            <TarotCard
              v-for="(card, index) in drawnCards"
              :key="`${card.cardId}-${index}`"
              :card-id="card.cardId"
              :is-reversed="card.isReversed"
            />
          </div>
        </div>

        <!-- 抽牌操作 -->
        <div
          class="flex w-full max-w-lg items-end justify-center gap-3 px-4 sm:gap-8"
          :class="{ 'opacity-60': isDrawing }"
          :inert="isDrawing"
        >
          <div class="min-w-0 flex-1">
            <NumberInput
              v-model="drawCount"
              label="抽牌數量"
              :min="minDrawCount"
              :max="maxDrawCount"
              input-class="h-14 w-full"
            />
          </div>

          <DrawButton
            button-class="h-14 w-24 shrink-0 sm:w-40"
            @click="handleDraw()"
          />
        </div>
      </div>
    </PageHeaderBackground>
  </main>
</template>

<style scoped>
.card {
  perspective: 1000px;
}

.content {
  display: grid;
  transform-style: preserve-3d;
}

.front,
.back {
  grid-area: 1 / 1;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.back {
  transform: rotateY(180deg);
}
</style>
