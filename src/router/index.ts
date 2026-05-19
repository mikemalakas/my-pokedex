import { createRouter, createWebHistory } from "vue-router";
import Index from "@/pages/Index.vue";
import Show from "@/pages/Show.vue";

const routes = [
  {
    path: "/",
    name: "Index",
    component: Index,
  },
  {
    path: "/pokemon/:name",
    name: "Show",
    component: Show,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
