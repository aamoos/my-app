import axios from "axios";

export function getApiErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    // 서버가 표준 응답(message) 내려주는 경우 우선 사용
    const msg =
      (err.response?.data as any)?.message ??
      err.response?.statusText ??
      err.message;

    return msg || "요청 중 오류가 발생했습니다.";
  }

  if (err instanceof Error) return err.message;
  return "알 수 없는 오류가 발생했습니다.";
}
