<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "vue-router";
import { Sparkles, History, Menu } from "lucide-vue-next";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/images/logo.png";

const route = useRoute();

// 導覽選單
const navItems = [
  {
    label: "開始抽牌",
    name: "draw-tarot",
    icon: Sparkles,
  },
  {
    label: "抽牌紀錄",
    name: "history",
    icon: History,
  },
] as const;

// 手機版選單狀態
const isMobileMenuOpen = ref(false);
</script>

<template>
  <header class="w-full border-b bg-background">
    <div
      class="mx-auto flex min-h-16 max-w-7xl items-center justify-start px-4 sm:px-6 lg:px-8"
    >
      <!-- 品牌 Logo 與文字 -->
      <RouterLink
        :to="{ name: 'draw-tarot' }"
        class="site-brand flex shrink-0 items-center gap-2 font-bold tracking-wide text-tarot-gold transition-colors text-xl"
      >
        <img
          :src="logo"
          alt="Tarot Compass Logo"
          class="h-10 w-auto object-contain"
        />
        <span>Tarot Compass</span>
      </RouterLink>

      <!-- 桌面版導覽列 -->
      <nav class="ml-6 hidden items-center gap-4 lg:flex">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="{ name: item.name }"
          :aria-current="route.name === item.name ? 'page' : undefined"
          class="inline-flex items-center gap-2 px-2 py-3 text-foreground bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-size-[0%_2px] bg-position-[0_100%] transition-all duration-300 ease-out hover:text-primary hover:bg-size-[100%_2px]"
        >
          <component :is="item.icon" class="size-4" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <!-- 手機版選單 -->
      <Sheet v-model:open="isMobileMenuOpen">
        <SheetTrigger as-child>
          <button
            type="button"
            class="ml-auto flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent lg:hidden"
            aria-label="開啟選單"
          >
            <Menu class="size-5" />
          </button>
        </SheetTrigger>

        <SheetContent side="right" class="w-70 sm:w-80">
          <SheetHeader>
            <SheetTitle>選單</SheetTitle>
          </SheetHeader>

          <!-- 手機版導覽列 -->
          <nav class="mt-6 flex flex-col items-start gap-3">
            <RouterLink
              v-for="item in navItems"
              :key="item.name"
              :to="{ name: item.name }"
              :aria-current="route.name === item.name ? 'page' : undefined"
              class="inline-flex items-center gap-2 px-2 py-3 text-foreground bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-size-[0%_2px] bg-position-[0_100%] transition-all duration-300 ease-out hover:text-primary hover:bg-size-[100%_2px]"
              @click="isMobileMenuOpen = false"
            >
              <component :is="item.icon" class="size-4" />
              <span>{{ item.label }}</span>
            </RouterLink>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  </header>
</template>
