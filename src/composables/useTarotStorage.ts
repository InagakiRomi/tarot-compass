import { useStorage } from "@vueuse/core";

/** 抽牌紀錄 */
interface TarotHistoryItem {
  id: number;
  createdAt: string;
  cards: String[];
  count: number;
}

// 歷史紀錄：最多保留 10 筆
const history = useStorage<TarotHistoryItem[]>("tarot-history", []);

// 自動遞增 ID
const nextId = useStorage<number>("tarot-next-id", 1);

export function useTarotStorage() {
  // 新增抽牌紀錄
  function saveDraw(cards: String[], tarotCount: number) {
    const record: TarotHistoryItem = {
      id: nextId.value++,
      createdAt: new Date().toISOString(),
      cards: cards,
      count: tarotCount,
    };

    // 新增歷史紀錄，最多保留 10 筆
    history.value = [record, ...history.value].slice(0, 10);
  }

  return {
    history,
    saveDraw,
  };
}
