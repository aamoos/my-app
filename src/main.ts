import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPersistedstate from "pinia-plugin-persistedstate";

import App from "./App.vue";
import { router } from "./router";
import { setupInterceptors } from "@/shared/api/interceptors";

const pinia = createPinia();
pinia.use(piniaPersistedstate);

setupInterceptors();

createApp(App).use(pinia).use(router).mount("#app");
