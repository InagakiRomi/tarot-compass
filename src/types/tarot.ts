/** 塔羅牌種類 */
export type TarotArcana = "major" | "minor";

/** 塔羅牌資料 */
export interface TarotCard {
  cardId: number;
  cardName: string;
  cardUrl: string;
  isReversed: boolean;
}
