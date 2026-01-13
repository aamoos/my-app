import type { AxiosError, InternalAxiosRequestConfig } from "axios";
import { http } from "./http";
import { useAuthStore } from "@/store/auth.store";
import { useToastStore } from "@/store/toast.store";

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let isRefreshing = false;
let waitQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

function resolveQueue(err: unknown, token?: string) {
  waitQueue.forEach((p) => {
    if (err) p.reject(err);
    else p.resolve(token!);
  });
  waitQueue = [];
}

export function setupInterceptors() {
  // ✅ request: 토큰 주입
  http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const auth = useAuthStore();
    if (auth.accessToken) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${auth.accessToken}`;
    }
    return config;
  });

  // ✅ response: 401이면 refresh -> 재시도
  http.interceptors.response.use(
    (res) => res,
    async (err: AxiosError) => {
      const status = err.response?.status;
      const toast = useToastStore();

      // ✅ 401이 아니면 공통 에러 토스트
      if (status !== 401) {
        const msg =
          (err.response?.data as any)?.message ??
          err.message ??
          "요청 중 오류가 발생했습니다.";
        toast.error(msg);
        return Promise.reject(err);
      }

      const auth = useAuthStore();
      const original = err.config as RetriableConfig | undefined;

      if (!original) return Promise.reject(err);

      // ✅ 무한루프 방지
      if (original._retry) {
        auth.logout();
        toast.error("세션이 만료되었습니다. 다시 로그인해주세요.");
        window.location.href = "/login";
        return Promise.reject(err);
      }
      original._retry = true;

      // ✅ refresh 요청 자체는 재시도 금지 (무한루프 방지)
      const url = original.url ?? "";
      if (url.includes("/api/v1/auth/refresh")) {
        auth.logout();
        toast.error("세션이 만료되었습니다. 다시 로그인해주세요.");
        window.location.href = "/login";
        return Promise.reject(err);
      }

      // ✅ 이미 refresh 중이면 큐 대기
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          waitQueue.push({
            resolve: (token: string) => {
              original.headers = original.headers ?? {};
              original.headers.Authorization = `Bearer ${token}`;
              resolve(http(original));
            },
            reject,
          });
        });
      }

      isRefreshing = true;

      try {
        // ✅ refreshToken()은 LoginRes: { accessToken: string }
        const data = await auth.refreshToken();
        const newToken = data.accessToken;

        // ✅ 대기 중인 요청들 재개
        resolveQueue(null, newToken);

        // ✅ 원 요청 재시도
        original.headers = original.headers ?? {};
        original.headers.Authorization = `Bearer ${newToken}`;
        return http(original);
      } catch (refreshErr) {
        auth.logout();
        resolveQueue(refreshErr);

        toast.error("세션이 만료되었습니다. 다시 로그인해주세요.");
        window.location.href = "/login";
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }
  );
}
