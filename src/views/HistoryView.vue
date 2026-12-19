<script setup lang="ts">
import { computed } from "vue";
import { Trash2 } from "@lucide/vue";

import PageHeaderBackground from "@/components/shared/PageHeaderBackground.vue";
import PageHeaderTitle from "@/components/shared/PageHeaderTitle.vue";
import DataTable from "@/components/shared/DataTable.vue";
import BaseButton from "@/components/shared/button/BaseButton.vue";
import CopyButton from "@/components/shared/button/CopyButton.vue";
import AlertDialog from "@/components/shared/AlertDialog.vue";

import { useTarotStorage } from "@/composables/useTarotStorage";
import { formatDateTime } from "@/utils/date";

// 取得抽牌歷史紀錄與清除方法
const { history, clearHistory } = useTarotStorage();

// 格式化抽牌歷史紀錄
const formattedHistory = computed(() =>
  history.value.map((item) => ({
    ...item,
    createdAt: formatDateTime(item.createdAt),
    rawCards: item.cards,
    cards: item.cards.join("、"),
  })),
);

// 刪除單筆抽牌紀錄
function deleteHistory(id: number | string) {
  history.value = history.value.filter((item) => item.id !== id);
}

// 表格欄位
const columns = [
  { key: "id", label: "順序" },
  { key: "createdAt", label: "時間" },
  { key: "cards", label: "抽牌結果", wrap: true },
  { key: "count", label: "數量" },
  { key: "actions", label: "功能" },
];
</script>

<template>
  <main class="mx-auto w-full max-w-5xl px-4">
    <PageHeaderBackground>
      <PageHeaderTitle
        title="抽牌紀錄"
        description="最近10次抽牌會留在這台裝置上"
      />

      <div class="space-y-4 px-4 pb-4">
        <!-- 清除全部紀錄 -->
        <div class="flex justify-end">
          <AlertDialog
            title="確定要清除全部紀錄嗎？"
            description="刪除後將無法還原，請確認是否繼續。"
            confirm-text="確定"
            cancel-text="取消"
            :show-cancel="true"
            @confirm="clearHistory"
          >
            <template #trigger>
              <BaseButton variant="rose"> 清除全部紀錄 </BaseButton>
            </template>
          </AlertDialog>
        </div>

        <!-- 抽牌紀錄表格 -->
        <DataTable :columns="columns" :data="formattedHistory" row-key="id">
          <template #cell="{ row, column, value }">
            <!-- 功能欄位 -->
            <div
              v-if="column.key === 'actions'"
              class="flex items-center justify-center gap-2"
            >
              <!-- 複製抽牌結果 -->
              <CopyButton :cards="row.rawCards" />

              <!-- 刪除單筆紀錄 -->
              <AlertDialog
                title="確定要刪除這筆紀錄嗎？"
                description="刪除後將無法還原，請確認是否繼續。"
                confirm-text="確定"
                cancel-text="取消"
                :show-cancel="true"
                @confirm="deleteHistory(row.id)"
              >
                <template #trigger>
                  <BaseButton variant="rose">
                    <Trash2 />
                    刪除
                  </BaseButton>
                </template>
              </AlertDialog>
            </div>

            <!-- 一般欄位 -->
            <template v-else>
              {{ value ?? "—" }}
            </template>
          </template>
        </DataTable>
      </div>
    </PageHeaderBackground>
  </main>
</template>
