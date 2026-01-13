import type { ApiResponse } from "@/shared/types/api";
import { ApiError } from "./api-error";

export function unwrap<T>(res: ApiResponse<T>): T {
  if (!res.success) {
    throw new ApiError(res.message ?? "요청이 실패했습니다.");
  }
  return res.data;
}
