import { ref, nextTick, onBeforeUnmount } from "vue";
import Cardistry from "cardistry";

export function useTarotAnimation() {
  const tarotDeck = ref<HTMLElement | null>(null);

  let cardistry: Cardistry | null = null;
  let isUnmounted = false;

  /** 播放抽牌動畫 */
  async function playDrawAnimation() {
    await nextTick();

    if (isUnmounted) return;

    const deck = tarotDeck.value;

    if (!deck) return;

    const cards = Array.from(deck.children);

    if (!cards.length) return;

    // 取得牌組容器的位置
    const deckRect = deck.getBoundingClientRect();
    const firstCardRect = cards[0]!.getBoundingClientRect();

    // 設定牌堆集中位置
    const centerX = deckRect.left + deckRect.width / 2;
    const centerY = firstCardRect.top + firstCardRect.height / 2;

    // 計算每張牌移動至牌堆的距離
    const offsets = cards.map((card) => {
      const rect = card.getBoundingClientRect();

      return {
        x: centerX - (rect.left + rect.width / 2),
        y: centerY - (rect.top + rect.height / 2),
      };
    });

    // 控制發牌間隔
    const delayStep = Math.min(100, 900 / Math.max(cards.length - 1, 1));

    cardistry = new Cardistry({
      target: "#tarot-animation-deck",
      autoplay: false,
      loop: 1,
      timing: "ease",

      states: [
        // 1. 集中牌堆
        {
          moveX: (i) => offsets[i]!.x,
          moveY: (i) => offsets[i]!.y,
          duration: 450,
        },

        // 2. 第一次洗牌
        {
          moveX: (i) => offsets[i]!.x + Math.random() * 180 - 90,
          moveY: (i) => offsets[i]!.y + Math.random() * 80 - 40,
          rotate: () => Math.random() * 70 - 35,
          duration: 450,
        },

        // 3. 收合牌堆
        {
          moveX: (i) => offsets[i]!.x,
          moveY: (i) => offsets[i]!.y,
          rotate: 0,
          duration: 300,
        },

        // 4. 第二次洗牌
        {
          moveX: (i) => offsets[i]!.x + Math.random() * 160 - 80,
          moveY: (i) => offsets[i]!.y + Math.random() * 100 - 50,
          rotate: () => Math.random() * 60 - 30,
          duration: 400,
        },

        // 5. 收合牌堆
        {
          moveX: (i) => offsets[i]!.x,
          moveY: (i) => offsets[i]!.y,
          rotate: 0,
          duration: 300,
        },

        // 6. 依序發牌
        {
          moveX: 0,
          moveY: 0,
          rotate: 0,
          duration: 500,
          delay: (i) => i * delayStep,
        },

        // 7. 依序翻牌
        {
          moveX: 0,
          moveY: 0,
          flipY: 180,
          duration: 450,
          delay: (i) => i * delayStep,
        },
      ],
    });

    try {
      await cardistry.play();
    } finally {
      stopDrawAnimation();
    }
  }

  /** 停止抽牌動畫 */
  function stopDrawAnimation() {
    cardistry?.stop();
    cardistry = null;
  }

  /** 離開頁面時停止動畫 */
  onBeforeUnmount(() => {
    isUnmounted = true;
    stopDrawAnimation();
  });

  return {
    tarotDeck,
    playDrawAnimation,
    stopDrawAnimation,
  };
}
