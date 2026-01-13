import axios from "axios";
import { ApiError } from "./api-error";

export function normalizeError(err: unknown): ApiError {
  if (err instanceof ApiError) return err;

  if (axios.isAxiosError(err)) {
    const status = err.response?.status;
    const message =
      (err.response?.data as any)?.message ??
      err.message ??
      "네트워크 오류가 발생했습니다.";

    return new ApiError(message, status);
  }

  if (err instanceof Error) return new ApiError(err.message);
  return new ApiError("알 수 없는 오류가 발생했습니다.");
}
