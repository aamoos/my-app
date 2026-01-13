import type { Router } from "vue-router";
import { useAuthStore } from "@/store/auth.store";

export function registerGuards(router: Router) {
  router.beforeEach((to) => {
    const auth = useAuthStore();

    // 로그인 체크
    if (to.meta?.requiresAuth && !auth.isAuthed) {
      return {
        name: "login",
        query: { redirect: to.fullPath },
      };
    }

    // ✅ Role 체크
    const requiredRoles = to.meta?.roles as string[] | undefined;
    if (requiredRoles && requiredRoles.length > 0) {
      const hasPermission = requiredRoles.some((r) =>
        auth.roles.includes(r as any)
      );

      if (!hasPermission) {
        return { name: "home" }; // 또는 403 페이지
      }
    }

    return true;
  });
}
