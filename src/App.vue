<script setup lang="ts">
import { RouterView } from "vue-router";
import ToastHost from "@/shared/ui/ToastHost.vue";
</script>

<template>
  <div class="app">
    <main class="content">
      <RouterView />
    </main>

    <!-- ✅ 전역 토스트 -->
    <ToastHost />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
}
.content {
  padding: 16px;
}
</style>
