import { defineStore } from "pinia";
import * as AuthApi from "@/features/auth/api/auth.api";
import type { Role } from "@/shared/types/role";
import type { LoginRes } from "@/features/auth/api/auth.api";
import { normalizeRoles } from "@/features/auth/utils/role";

type AuthState = {
  accessToken: string;
  roles: Role[];
};

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    accessToken: "",
    roles: [],
  }),

  getters: {
    isAuthed: (s) => !!s.accessToken,
    hasRole: (s) => (role: Role) => s.roles.includes(role),
  },

  actions: {
    async login(email: string, password: string): Promise<LoginRes> {
      const data = await AuthApi.login({ email, password });

      this.accessToken = data.accessToken;

      const roles = normalizeRoles((data as any).roles);
      this.roles = roles.length ? roles : (["USER"] as Role[]); // fallback

      return data;
    },

    async refreshToken(): Promise<LoginRes> {
      const data = await AuthApi.refresh();

      this.accessToken = data.accessToken;

      const roles = normalizeRoles((data as any).roles);
      if (roles.length) this.roles = roles; // refresh에서 roles 안 오면 기존 유지

      return data;
    },

    logout() {
      this.accessToken = "";
      this.roles = [];
    },
  },

  persist: {
    key: "auth",
    storage: localStorage,
    pick: ["accessToken", "roles"],
  },
});
