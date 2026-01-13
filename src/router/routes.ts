import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("@/pages/HomePage.vue"),
    meta: { title: "Home", requiresAuth: true }, // ✅ 필요하면 true
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/pages/LoginPage.vue"),
    meta: { title: "Login" },
  },

  {
    path: "/admin",
    name: "admin",
    component: () => import("@/pages/AdminPage.vue"),
    meta: {
      requiresAuth: true,
      roles: ["ADMIN"],
    },
  },

  // ✅ 404 catch-all은 항상 맨 아래
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/pages/NotFoundPage.vue"),
    meta: { title: "Not Found" },
  },
];
