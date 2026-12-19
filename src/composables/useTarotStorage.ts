import { useStorage } from "@vueuse/core";

/** 抽牌紀錄 */
interface TarotHistoryItem {
  id: number;
  createdAt: string;
  cards: string[];
  count: number;
}

// 歷史紀錄：最多保留 10 筆
const history = useStorage<TarotHistoryItem[]>("tarot-history", []);

// 自動遞增 ID
const nextId = useStorage<number>("tarot-next-id", 1);

export function useTarotStorage() {
  // 新增抽牌紀錄
  function saveDraw(cards: string[], tarotCount: number) {
    const record: TarotHistoryItem = {
      id: nextId.value++,
      createdAt: new Date().toISOString(),
      cards: cards,
      count: tarotCount,
    };

    history.value = [record, ...history.value].slice(0, 10);
  }

  // 清除全部抽牌紀錄
  function clearHistory() {
    history.value = [];
    nextId.value = 1;
  }

  return {
    history,
    saveDraw,
    clearHistory,
  };
}
