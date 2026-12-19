<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import Button from "@/components/shared/button/Button.vue";

interface Props {
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
}

withDefaults(defineProps<Props>(), {
  description: "",
  confirmText: "確認",
  cancelText: "取消",
  showCancel: false,
});

const open = defineModel<boolean>("open", {
  default: false,
});

const emit = defineEmits<{
  confirm: [];
  cancel: [];
}>();
</script>

<template>
  <AlertDialog v-model:open="open">
    <!-- 自訂觸發按鈕 -->
    <AlertDialogTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" />
    </AlertDialogTrigger>

    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>
          {{ title }}
        </AlertDialogTitle>

        <AlertDialogDescription v-if="description">
          {{ description }}
        </AlertDialogDescription>
      </AlertDialogHeader>

      <AlertDialogFooter>
        <!-- 取消按鈕：依據 showCancel 決定是否顯示 -->
        <AlertDialogCancel v-if="showCancel" as-child>
          <Button variant="rose" @click="emit('cancel')">
            {{ cancelText }}
          </Button>
        </AlertDialogCancel>

        <!-- 確認按鈕：預設金色 -->
        <AlertDialogAction as-child>
          <Button variant="gold" @click="emit('confirm')">
            {{ confirmText }}
          </Button>
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
