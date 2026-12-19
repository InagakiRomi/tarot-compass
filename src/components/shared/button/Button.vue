<script setup lang="ts">
import { Button } from "@/components/ui/button";

withDefaults(
  defineProps<{
    variant?: "gold" | "rose";
    size?: "sm" | "md";
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
  }>(),
  {
    variant: "gold",
    size: "md",
    disabled: false,
    type: "button",
  },
);

defineOptions({
  inheritAttrs: false,
});
</script>

<template>
  <Button
    v-bind="$attrs"
    :type="type"
    :disabled="disabled"
    :size="size === 'sm' ? 'sm' : 'default'"
    :class="[
      'rounded-full transition-all duration-100 active:brightness-75 active:scale-[0.98]',
      variant === 'gold'
        ? 'border border-tarot-gold-border bg-tarot-gold-bg text-tarot-gold hover:border-tarot-gold-hover-border hover:bg-tarot-gold-hover-bg hover:text-tarot-gold-bright'
        : 'border border-tarot-rose-border bg-tarot-rose-bg text-tarot-rose hover:border-tarot-rose-hover-border hover:bg-tarot-rose-hover-bg hover:text-tarot-rose-bright',
    ]"
  >
    <slot />
  </Button>
</template>
