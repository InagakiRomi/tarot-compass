import dayjs from "dayjs";
import "dayjs/locale/zh-tw";

// 全域語系設定
dayjs.locale("zh-tw");

// 預設時間格式
export const DATE_TIME_FORMAT = "YYYY/MM/DD HH:mm:ss";
export const DATE_FORMAT = "YYYY/MM/DD";
export const TIME_FORMAT = "HH:mm:ss";

// 格式化日期時間
export function formatDateTime(
  value: string | number | Date,
  format: string = DATE_TIME_FORMAT,
): string {
  return dayjs(value).format(format);
}
