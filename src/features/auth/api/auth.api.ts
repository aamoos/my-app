import { http } from "@/shared/api/http";
import type { ApiResponse } from "@/shared/types/api";
import { unwrap } from "@/shared/api/unwrap";
import { request } from "@/shared/api/request";
import type { Role } from "@/shared/types/role";

export type LoginReq = { email: string; password: string };
export type LoginRes = {
  accessToken: string;
  roles: Role[];
};

const LOGIN_URL = "/api/v1/auth/login";
const REFRESH_URL = "/api/v1/auth/refresh";

export async function login(payload: LoginReq) {
  return request(async () => {
    const { data } = await http.post<ApiResponse<LoginRes>>(LOGIN_URL, payload);
    return unwrap(data); // ✅ 성공 data만 반환
  });
}

export async function refresh() {
  return request(async () => {
    const { data } = await http.post<ApiResponse<LoginRes>>(REFRESH_URL);
    return unwrap(data);
  }, { silent: true }); // ✅ refresh 실패는 인터셉터가 처리하니까 토스트는 조용히
}
