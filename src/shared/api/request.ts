import { normalizeError } from "./normalize-error";
import { useToastStore } from "@/store/toast.store";

/**
 * - try/catch 반복 제거
 * - 실패 시 toast 자동
 * - 필요하면 silent 옵션으로 토스트 끄기
 */
export async function request<T>(
  fn: () => Promise<T>,
  opts?: { silent?: boolean }
): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    const err = normalizeError(e);

    if (!opts?.silent) {
      const toast = useToastStore();
      toast.error(err.message);
    }

    throw err; // 필요한 곳에서 추가 처리 가능
  }
}
