<script setup lang="ts">
import { useToastStore } from "@/store/toast.store";

const toast = useToastStore();
</script>

<template>
  <div class="toast-host">
    <div
      v-for="t in toast.items"
      :key="t.id"
      class="toast"
      :data-type="t.type"
      @click="toast.dismiss(t.id)"
      role="status"
      aria-live="polite"
    >
      <span class="msg">{{ t.message }}</span>
      <button class="x" type="button" aria-label="닫기" @click.stop="toast.dismiss(t.id)">
        ×
      </button>
    </div>
  </div>
</template>

<style scoped>
.toast-host {
  position: fixed;
  right: 16px;
  bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 9999;
}

.toast {
  min-width: 240px;
  max-width: 360px;
  padding: 12px 12px;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0,0,0,.12);
  background: white;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
}

.toast[data-type="success"] { border-left: 6px solid #16a34a; }
.toast[data-type="error"]   { border-left: 6px solid #dc2626; }
.toast[data-type="info"]    { border-left: 6px solid #2563eb; }

.msg { font-size: 14px; line-height: 1.4; }
.x {
  border: none;
  background: transparent;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  padding: 0 4px;
}
</style>
