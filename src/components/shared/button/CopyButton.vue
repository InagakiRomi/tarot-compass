<script setup lang="ts">
import { computed, ref } from "vue";
import { Copy, Check, X } from "@lucide/vue";
import { useClipboard } from "@vueuse/core";
import { toast } from "vue-sonner";

import BaseButton from "@/components/shared/button/BaseButton.vue";

const props = defineProps<{
  cards: string[];
}>();

const { copy } = useClipboard({ legacy: true });

// 整理複製文字
const copyContent = computed(() => {
  return props.cards.map((card, index) => `${index + 1}. ${card}`).join("\n");
});

// idle：預設狀態
// copied：複製成功
// empty：尚未抽牌
const status = ref<"idle" | "copied" | "empty">("idle");

let timer: ReturnType<typeof setTimeout>;

async function handleCopy() {
  clearTimeout(timer);

  // 檢查是否有內容
  if (!copyContent.value.trim()) {
    status.value = "empty";

    toast.warning("尚未抽牌", {
      description: "請先抽牌，再複製占卜結果。",
    });

    timer = setTimeout(() => {
      status.value = "idle";
    }, 1500);

    return;
  }

  try {
    await copy(copyContent.value);
    status.value = "copied";

    timer = setTimeout(() => {
      status.value = "idle";
    }, 1500);
  } catch {
    status.value = "idle";
  }
}
</script>

<template>
  <BaseButton variant="gold" size="sm" @click="handleCopy">
    <X v-if="status === 'empty'" aria-hidden="true" />
    <Check v-else-if="status === 'copied'" aria-hidden="true" />
    <Copy v-else aria-hidden="true" />

    {{
      status === "empty"
        ? "尚未抽牌"
        : status === "copied"
          ? "複製成功"
          : "複製結果"
    }}
  </BaseButton>
</template>
