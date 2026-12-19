<script setup lang="ts">
import { Trash2 } from "@lucide/vue";
import { ref } from "vue";
import { toast } from "vue-sonner";

import Button from "@/components/shared/button/Button.vue";
import CopyButton from "@/components/shared/button/CopyButton.vue";
import AlertDialog from "@/components/shared/AlertDialog.vue";
import DataTable from "@/components/shared/DataTable.vue";
import PageHeaderBackground from "@/components/shared/PageHeaderBackground.vue";
import PageHeaderTitle from "@/components/shared/PageHeaderTitle.vue";

import { formatTarotCard, formatTarotReading } from "@/lib/tarotReading";

import {
  MAX_HISTORY_RECORDS,
  useHistoryState,
  type DrawHistoryRecord,
} from "@/stores/history";

// 表格欄位
const columns = [
  { key: "drawnAt", label: "時間" },
  { key: "cards", label: "牌名" },
  { key: "count", label: "數量" },
  { key: "actions", label: "操作" },
];

// 日期格式
const drawnAtFormat = new Intl.DateTimeFormat("zh-TW", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// 歷史紀錄狀態
const { records, clearHistory, removeRecord } = useHistoryState();

// 單筆刪除狀態
const pendingDelete = ref<DrawHistoryRecord | null>(null);
const isDeleteDialogOpen = ref(false);

// 取得紀錄資料
function getRecord(row: object): DrawHistoryRecord {
  return row as DrawHistoryRecord;
}

// 格式化抽牌時間
function formatDrawnAt(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return drawnAtFormat.format(date);
}

// 清除全部紀錄
function confirmClear() {
  if (records.value.length === 0) {
    return;
  }

  clearHistory();
  toast.success("已清除歷史紀錄");
}

// 開啟單筆刪除視窗
function openDeleteDialog(record: DrawHistoryRecord) {
  pendingDelete.value = record;
  isDeleteDialogOpen.value = true;
}

// 處理單筆刪除視窗開關
function onDeleteDialogOpen(open: boolean) {
  isDeleteDialogOpen.value = open;

  if (!open) {
    pendingDelete.value = null;
  }
}

// 確認刪除單筆紀錄
function confirmDelete() {
  const record = pendingDelete.value;

  if (!record) {
    return;
  }

  removeRecord(record.id);
  toast.success("已刪除這筆紀錄");
}
</script>

<template>
  <main class="history-page">
    <div class="history-layout">
      <PageHeaderBackground>
        <PageHeaderTitle
          title="抽牌紀錄"
          :description="`最近${MAX_HISTORY_RECORDS}次抽牌會留在這台裝置上`"
        />

        <section class="history-board" aria-label="抽牌歷史">
          <DataTable
            :columns="columns"
            :data="records"
            row-key="id"
            empty-text="還沒有抽牌紀錄"
          >
            <template #cell="{ row, column, value }">
              <!-- 抽牌時間 -->
              <template v-if="column.key === 'drawnAt'">
                {{ formatDrawnAt(String(value ?? "")) }}
              </template>

              <!-- 抽到的牌 -->
              <ul v-else-if="column.key === 'cards'">
                <li
                  v-for="(card, index) in getRecord(row).cards"
                  :key="`${getRecord(row).id}-${card.cardId}-${index}`"
                >
                  {{ formatTarotCard(card) }}
                </li>
              </ul>

              <!-- 抽牌數量 -->
              <template v-else-if="column.key === 'count'">
                {{ value ?? "-" }}
              </template>

              <!-- 操作按鈕 -->
              <div
                v-else-if="column.key === 'actions'"
                class="history-row-actions"
              >
                <CopyButton
                  :content="formatTarotReading(getRecord(row).cards)"
                />

                <Button
                  variant="rose"
                  size="sm"
                  @click="openDeleteDialog(getRecord(row))"
                >
                  <Trash2 aria-hidden="true" />
                  刪除
                </Button>
              </div>

              <template v-else>
                {{ value ?? "-" }}
              </template>
            </template>
          </DataTable>

          <div class="history-actions">
            <!-- 清除全部紀錄 -->
            <!-- 清除全部紀錄：雙按鈕 -->
            <AlertDialog
              title="清除紀錄"
              description="刪除後無法復原，這台裝置上的抽牌紀錄都會消失"
              confirm-text="確認清除"
              :show-cancel="true"
              @confirm="confirmClear"
            >
              <template #trigger>
                <Button variant="gold" :disabled="records.length === 0">
                  清除紀錄
                </Button>
              </template>
            </AlertDialog>
          </div>

          <!-- 刪除單筆紀錄：雙按鈕 -->
          <AlertDialog
            :open="isDeleteDialogOpen"
            title="刪除這筆紀錄"
            description="刪除後無法復原，這筆抽牌紀錄會從這台裝置消失"
            confirm-text="確認刪除"
            :show-cancel="true"
            @update:open="onDeleteDialogOpen"
            @confirm="confirmDelete"
          />
        </section>
      </PageHeaderBackground>
    </div>
  </main>
</template>

<style scoped>
.history-page {
  position: relative;
  isolation: isolate;
  display: flex;
  width: 100%;
  max-width: 100vw;
  min-width: 0;
  min-height: 100svh;
  flex-direction: column;
  color: var(--tarot-text);
  background:
    radial-gradient(ellipse at 50% 38%, rgb(90 48 140 / 0.07), transparent 46%),
    linear-gradient(180deg, var(--bg-purple) 0%, var(--bg-dark) 100%);
}

.history-layout {
  position: relative;
  z-index: 1;
  display: flex;
  width: 100%;
  max-width: 76rem;
  margin-inline: auto;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
}

.history-board {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: 0 1.15rem 1.25rem;
}

.history-row-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.history-actions {
  display: flex;
  justify-content: center;
  margin-top: 1.15rem;
}
</style>
