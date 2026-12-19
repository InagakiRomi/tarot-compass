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
    size="md"
    :disabled="disabled"
    :class="['text-xl!', buttonClass]"
    @click="emit('click', $event)"
  >
    ✧ 抽牌 ✧
  </BaseButton>
</template>
