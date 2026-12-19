<script setup lang="ts">
import { ref } from "vue";
import { Copy, Check } from "@lucide/vue";
import { useClipboard } from "@vueuse/core";
import Button from "@/components/shared/button/Button.vue";

const props = defineProps<{
  content: string;
}>();

const { copy } = useClipboard({ legacy: true });
const copied = ref(false);

let timer: ReturnType<typeof setTimeout>;

async function handleCopy() {
  try {
    await copy(props.content);
    copied.value = true;

    clearTimeout(timer);
    timer = setTimeout(() => {
      copied.value = false;
    }, 1500);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <Button variant="gold" size="sm" @click="handleCopy">
    <Check v-if="copied" aria-hidden="true" />
    <Copy v-else aria-hidden="true" />

    {{ copied ? "已複製" : "複製" }}
  </Button>
</template>
