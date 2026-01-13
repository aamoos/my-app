<script setup lang="ts">
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

function onLogout() {
  auth.logout();
  router.replace("/login");
}
</script>

<template>
  <section>
    <h1>Home</h1>

    <p v-if="auth.isAuthed">로그인 상태</p>
    <p v-else>비로그인 상태</p>

    <button v-if="auth.isAuthed" @click="onLogout">로그아웃</button>
  </section>
</template>

<style scoped>
section {
  padding: 24px;
}
</style>
