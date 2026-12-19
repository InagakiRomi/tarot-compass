<script setup lang="ts">
import BaseButton from "@/components/shared/button/BaseButton.vue";

withDefaults(
  defineProps<{
    disabled?: boolean;
    buttonClass?: string;
  }>(),
  {
    disabled: false,
    buttonClass: "",
  },
);

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<template>
  <BaseButton
    variant="rose"
    :disabled="disabled"
    :class="buttonClass"
    @click="emit('click', $event)"
  >
    <span class="text-base">✧</span>
    抽牌
    <span class="text-base">✧</span>
  </BaseButton>
</template>
