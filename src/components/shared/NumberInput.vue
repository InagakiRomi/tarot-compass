<script setup lang="ts">
import { Input } from "@/components/ui/input";
import { toast } from "vue-sonner";

const props = withDefaults(
  defineProps<{
    modelValue: number;
    label?: string;
    min?: number;
    max?: number;
    inputClass?: string;
  }>(),
  {
    min: 1,
    max: 78,
    inputClass: "",
  },
);

const emit = defineEmits<{
  (event: "update:modelValue", value: number): void;
}>();

// 顯示範圍錯誤
function showRangeError() {
  toast.error(`請輸入 ${props.min}～${props.max} 之間的數字`);
}

// 減少
function decrease() {
  if (props.modelValue > props.min) {
    emit("update:modelValue", props.modelValue - 1);
  }
}

// 增加
function increase() {
  if (props.modelValue < props.max) {
    emit("update:modelValue", props.modelValue + 1);
  }
}

// 更新輸入值
function updateValue(value: string | number) {
  if (value === "") return;

  const nextValue = Number(value);

  if (!Number.isInteger(nextValue)) return;

  if (nextValue < props.min || nextValue > props.max) {
    showRangeError();
    emit(
      "update:modelValue",
      Math.min(Math.max(nextValue, props.min), props.max),
    );
    return;
  }

  emit("update:modelValue", nextValue);
}
</script>

<template>
  <div class="inline-flex flex-col items-start gap-2">
    <span v-if="props.label" class="text-sm font-medium text-foreground">
      {{ props.label }}
    </span>

    <div class="relative inline-flex items-center">
      <Input
        type="number"
        :model-value="props.modelValue"
        :min="props.min"
        :max="props.max"
        step="1"
        :aria-label="props.label || '數量'"
        :class="[
          'px-12 text-center text-base tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
          props.inputClass,
        ]"
        @update:model-value="updateValue"
      />

      <button
        type="button"
        aria-label="減少數量"
        :disabled="props.modelValue <= props.min"
        class="absolute inset-y-0 left-0 z-10 flex w-12 items-center justify-center text-xl text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
        @click="decrease"
      >
        −
      </button>

      <button
        type="button"
        aria-label="增加數量"
        :disabled="props.modelValue >= props.max"
        class="absolute inset-y-0 right-0 z-10 flex w-12 items-center justify-center text-xl text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
        @click="increase"
      >
        +
      </button>
    </div>
  </div>
</template>
