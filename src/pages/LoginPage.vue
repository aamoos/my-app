<script setup lang="ts">
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useAuthStore } from "@/store/auth.store";
import { getApiErrorMessage } from "@/shared/api/error";
import { useToastStore } from "@/store/toast.store";

const toast = useToastStore();
const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMessage = ref<string>("");

async function onLogin() {
  loading.value = true;
  try {
    await auth.login(email.value, password.value);
    router.replace(((route.query.redirect as string) ?? "/"));
  } finally {
    loading.value = false;
  }
}

</script>

<template>
  <section>
    <h1>Login</h1>

    <form @submit.prevent="onLogin">
      <div>
        <input v-model="email" type="email" placeholder="email" required />
      </div>

      <div>
        <input v-model="password" type="password" placeholder="password" required />
      </div>

      <p v-if="errorMessage" style="color: red">
        {{ errorMessage }}
      </p>

      <button type="submit" :disabled="loading">
        {{ loading ? "로그인 중..." : "로그인" }}
      </button>
    </form>
  </section>
</template>

<style scoped>
section {
  padding: 24px;
}
input {
  margin-bottom: 8px;
}
</style>
