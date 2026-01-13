<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <section>
    <h1>404</h1>
    <p>페이지를 찾을 수 없습니다.</p>

    <div class="actions">
      <button @click="router.replace('/')">홈으로</button>
      <button @click="router.back()">뒤로</button>
    </div>
  </section>
</template>

<style scoped>
section { padding: 24px; }
.actions { display: flex; gap: 8px; margin-top: 12px; }
</style>
