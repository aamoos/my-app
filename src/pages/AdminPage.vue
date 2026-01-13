<script setup lang="ts">
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

function goHome() {
  router.replace("/");
}
</script>

<template>
  <section class="page">
    <header class="head">
      <h1>Admin</h1>
      <p class="sub">관리자 전용 페이지</p>
    </header>

    <div class="card">
      <div class="row">
        <span class="label">로그인</span>
        <span class="value">{{ auth.isAuthed ? "YES" : "NO" }}</span>
      </div>

      <div class="row">
        <span class="label">Roles</span>
        <span class="value">{{ auth.roles.join(", ") || "-" }}</span>
      </div>

      <div class="hint">
        이 페이지는 <code>meta.roles = ["ADMIN"]</code> 조건을 통과한 사용자만 접근할 수 있어요.
      </div>

      <div class="actions">
        <button type="button" @click="goHome">홈으로</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  padding: 24px;
}
.head {
  margin-bottom: 16px;
}
.sub {
  margin: 6px 0 0;
  color: #6b7280;
  font-size: 14px;
}
.card {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  background: #fff;
  max-width: 520px;
}
.row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f3f4f6;
}
.row:last-child {
  border-bottom: none;
}
.label {
  color: #6b7280;
}
.value {
  font-weight: 700;
}
.hint {
  margin-top: 12px;
  color: #374151;
  font-size: 14px;
}
.actions {
  margin-top: 16px;
  display: flex;
  gap: 8px;
}
button {
  padding: 8px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: white;
  cursor: pointer;
}
button:hover {
  background: #f9fafb;
}
code {
  background: #f3f4f6;
  padding: 2px 6px;
  border-radius: 6px;
}
</style>
