import { createRouter, createWebHashHistory } from "vue-router";

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/draw-tarot",
      name: "draw-tarot",
      component: () => import("@/views/DrawTarotView.vue"),
    },
    {
      path: "/history",
      name: "history",
      component: () => import("@/views/HistoryView.vue"),
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: { name: "draw-tarot" },
    },
  ],
});

export default router;
