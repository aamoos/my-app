import { defineStore } from "pinia";

export type ToastType = "success" | "error" | "info";

export type ToastItem = {
  id: string;
  type: ToastType;
  message: string;
  durationMs: number;
};

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export const useToastStore = defineStore("toast", {
  state: () => ({
    items: [] as ToastItem[],
  }),

  actions: {
    show(message: string, type: ToastType = "info", durationMs = 2500) {
      const id = uid();
      this.items.push({ id, type, message, durationMs });

      window.setTimeout(() => {
        this.dismiss(id);
      }, durationMs);

      return id;
    },

    success(message: string, durationMs = 2500) {
      return this.show(message, "success", durationMs);
    },

    error(message: string, durationMs = 3000) {
      return this.show(message, "error", durationMs);
    },

    info(message: string, durationMs = 2500) {
      return this.show(message, "info", durationMs);
    },

    dismiss(id: string) {
      this.items = this.items.filter((t) => t.id !== id);
    },

    clear() {
      this.items = [];
    },
  },
});
