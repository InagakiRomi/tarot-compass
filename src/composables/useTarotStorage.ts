import { useStorage } from "@vueuse/core";
import type { TarotCard, TarotArcana } from "@/types/tarot";

/** 抽牌頁面 */
interface TarotCurrent {
  lastCards: TarotCard[];
  animationEnabled: boolean;
  arcana: TarotArcana;
  count: number;
}

/** 抽牌紀錄 */
interface TarotHistoryItem {
  id: string;
  createdAt: string;
  cards: TarotCard[];
  count: number;
}

// 目前狀態：只保留最新一筆
const current = useStorage<TarotCurrent>(
  "tarot-current",
  {
    lastCards: [],
    animationEnabled: true,
    arcana: "major",
    count: 5,
  },
  undefined,
  { mergeDefaults: true },
);

// 歷史紀錄：最多保留 10 筆
const history = useStorage<TarotHistoryItem[]>("tarot-history", []);

export function useTarotStorage() {
  // 新增抽牌紀錄
  function saveDraw(cards: TarotCard[]) {
    const savedCards = [...cards];

    const record: TarotHistoryItem = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      cards: savedCards,
      count: current.value.count,
    };

    // 更新最新一次抽牌結果
    current.value.lastCards = [...savedCards];

    // 新增歷史紀錄，最多保留10筆
    history.value = [record, ...history.value].slice(0, 10);
  }

  return {
    current,
    history,
    saveDraw,
  };
}
